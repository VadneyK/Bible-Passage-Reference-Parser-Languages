import { combinedPrefixes, excludedSpellings, preferredNames, spacedNames, includeName } from "./combined";
import { crossTokens, tokenKey, type TokenConflict } from "./cross_tokens";
import { getLanguageArgs } from "./args";
import { getYamlData } from "./yaml_files";
import { combineAmbiguousNames, mergeBooks } from "./books";
import { BookPrefixIndex, buildBookRegexps, findMarkSensitiveNames } from "./book_regexps";
import { expandNormalizedStrings, buildRecursive, buildTranslationPattern, buildVariablePattern, buildVariablePatternsForRegexp } from "./regexps";
import { parseTranslationRows, parseTranslationSystemsLiteral, parseTranslationSystemsYaml } from "./translations";
import { langCodeToFileBase } from "./lang_code_utils";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import YAML from "yaml";
import { build } from "esbuild";

// Get the directory containing this script file
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to data directory relative to this script (src/build_lang.ts -> ../data)
const langDir = resolve(__dirname, "../data");
const translationsDir = resolve(__dirname, "../translation_systems");
const namesDir = resolve(__dirname, "../book_names/all");
const langOutputDir = resolve(__dirname, "../lang");

const buildArgs = await getLanguageArgs(langDir);
const langs = buildArgs.langs;
const { profile } = buildArgs;
const yamlData = await getYamlData(langs, langDir, !!profile);
// Full uses the selected languages with English first. ASCII uses only
// English passage vocabulary, punctuation and translation codes.
const grammarSources = profile === "ascii" ? yamlData.sources.slice(0, 1) : yamlData.sources;
const grammarData = profile === "ascii" ? structuredClone(yamlData.sources[0]) : yamlData;
type NormalizeMode = "none" | "combining_characters";
type VariableInput = string[] | VariableItem[];
type TranslationInputRow = string | { text?: string; osis?: string; system?: string };
type ReplaceSpacesConfig = { regexp: string; replacement: string } | null;

function isRecord(value: unknown): value is Record<string, unknown> {
	return Boolean(value) && typeof value === "object";
}

const rawOptions = grammarData.options;
// Languages can allow extra chapter-verse separators (e.g., the full-width colon in CJK text). They have to be valid both in the grammar and in the characters allowed after a book, so add them to the latter here, before anything reads it.
const numberPrefix = (typeof rawOptions.number_prefix === "string" ? rawOptions.number_prefix : "")
	.replace(/[\\\]\[^-]/g, "\\$&");
const extraCvSeparatorsClass = (typeof rawOptions.extra_chapter_verse_separators === "string" ? rawOptions.extra_chapter_verse_separators : "")
	.replace(/[\\\]\[^-]/g, "\\$&");
// An ordinal prefix may follow a book directly, but is not a chapter/verse separator.
const afterBookExtras = extraCvSeparatorsClass + numberPrefix;
if (afterBookExtras) {
	const afterBook = rawOptions.after_book_allowed_characters;
	if (!isRecord(afterBook) || typeof afterBook.regexp !== "string" || !/^\[(?!\^)/.test(afterBook.regexp)) {
		throw new Error("number_prefix and extra_chapter_verse_separators require after_book_allowed_characters to be a non-negated character class");
	}
	afterBook.regexp = `[${afterBookExtras}${afterBook.regexp.slice(1)}`;
}
const rawVariables = isRecord(grammarData.variables) ? grammarData.variables : {};
let translationRows: TranslationInputRow[] = Array.isArray(grammarData.translations)
	? (grammarData.translations as TranslationInputRow[])
	: [];
const normalizeMode = (rawOptions.normalize ?? "combining_characters") as NormalizeMode;
const trailingDotsMode = (rawOptions.trailing_dots_in_variables ?? "as_is") as "optional" | "as_is";
const getVariable = (name: string): VariableInput => {
	const value = rawVariables[name];
	return Array.isArray(value) ? (value as VariableInput) : [];
};
const getOptionRegexp = (name: string): string => {
	const value = rawOptions[name];
	if (isRecord(value) && typeof value.regexp === "string") return value.regexp;
	throw new Error(`Missing required option regexp: ${name}`);
};
const replaceSpacesWith = (() => {
	const value = rawOptions.replace_characters_with;
	if (!value) return null;
	if (Array.isArray(value)) {
		const first = value[0];
		const regexp = isRecord(first) ? first.regexp : first;
		const replacement = value[1];
		if (typeof regexp === "string" && typeof replacement === "string") {
			return { regexp, replacement };
		}
		return null;
	}
	if (isRecord(value)) {
		const regexp = value.regexp;
		const replacement = value.replacement;
		if (typeof regexp === "string" && typeof replacement === "string") {
			return { regexp, replacement };
		}
	}
	return null;
})() as ReplaceSpacesConfig;

function expandNegatedCharClass(base: string, useUnicodeNumbers: boolean): string {
	const match = base.match(/^\[\^([^\]]+)\]$/);
	if (!match) return base;
	const chars = match[1];
	if (useUnicodeNumbers && chars.includes("\\p{N}")) return base;
	if (!useUnicodeNumbers && chars.includes("0-9")) return base;
	const numberClass = useUnicodeNumbers ? "\\p{N}" : "0-9";
	return `[^${chars}${numberClass}]`;
}

function buildPreBook(beforeChars: string): RegExp {
	return new RegExp(`(?:^|(?<=${beforeChars}))`, "gu");
}

function buildPreNumberBook(beforeChars: string): RegExp {
	const needsLookbehind = /\p\{L\}/.test(beforeChars);
	const expanded = expandNegatedCharClass(beforeChars, needsLookbehind);
	const lookbehind = needsLookbehind ? `(?<!\\d:(?=\\d))` : "";
	return new RegExp(`(?:^|(?<=${expanded})${lookbehind})`, "gu");
}

// A pattern that uses a Unicode property escape (`\p{L}`, usually from a language's `regexp_after`) only means that under the `u` flag; without it, JavaScript reads `\p{L}` as the literal text "p{L}" and the check silently does nothing. Add the flag whenever the pattern needs it.
function unicodeAwareRegExp(source: string, flags = ""): RegExp {
	const needsUnicode = /\\[pP]\{/.test(source) && !/[uv]/.test(flags);
	return new RegExp(source, needsUnicode ? `${flags}u` : flags);
}

function buildPostBook(afterChars: string): RegExp {
	return new RegExp(`(?:(?=${afterChars})|$)`, "gu");
}

type ExpandCharacters = Record<string, string[]>;

function normalizeExpandCharacters(options: Record<string, unknown> | undefined): ExpandCharacters {
	const out: ExpandCharacters = {};
	if (!options) return out;

	const entries = Array.isArray(options.expand_characters) ? options.expand_characters : [];
	for (const entry of entries) {
		if (!entry || typeof entry !== "object") continue;
		const key = String((entry as { character?: unknown }).character ?? "");
		const values = Array.isArray((entry as { expand?: unknown }).expand)
			? ((entry as { expand: unknown[] }).expand).map((v) => String(v))
			: [];
		if (!key || values.length === 0) continue;
		const set = new Set<string>(values);
		set.add(key);
		out[key] = Array.from(set);
	}

	const alternateApostrophes = Array.isArray(options.alternate_straight_apostrophe_characters)
		? options.alternate_straight_apostrophe_characters.map((v) => String(v))
		: [];
	if (alternateApostrophes.length > 0) {
		const set = new Set<string>(out["'"] ?? ["'"]);
		for (const alt of alternateApostrophes) set.add(alt);
		out["'"] = Array.from(set);
	}

	return out;
}

const expandCharacters = normalizeExpandCharacters(rawOptions);

function expandTextVariantsForYaml(
	text: string,
	allowOptionalSpaces: boolean,
	allowOptionalDots: boolean,
	expandCharacters: ExpandCharacters = {},
	maxVariants = 4096
): string[] {
	const dotChars = new Set([".", "۔", "．"]);
	let variants: string[] = [""];
	for (const ch of text) {
		const next: string[] = [];
		const isSpace = ch === " ";
		const isDot = dotChars.has(ch);
		const alternates = expandCharacters[ch];
		for (const v of variants) {
			next.push(v + ch);
			if (isSpace && allowOptionalSpaces) {
				next.push(v);
			}
			if (isDot && allowOptionalDots) {
				next.push(v);
			}
			if (alternates && alternates.length > 0) {
				for (const alt of alternates) {
					if (alt !== ch) {
						next.push(v + alt);
					}
				}
			}
			if (next.length > maxVariants) return [text];
		}
		variants = next;
	}
	return variants;
}

function normalizeVariableItems(variable: string[] | VariableItem[]): VariableItem[] {
	return (variable as (string | VariableItem)[]).map((item) => {
		if (typeof item === "string") return { text: item };
		return item;
	});
}

function expandVariableCharacters(variable: string[] | VariableItem[]) {
	if (!variable || variable.length === 0) return variable;
	const items = normalizeVariableItems(variable);
	const out: VariableItem[] = [];
	for (const item of items) {
		if (!item.text) {
			out.push(item);
			continue;
		}
		for (const text of expandTextVariantsForYaml(String(item.text), false, false, expandCharacters)) {
			out.push({ ...item, text });
		}
	}
	// A shorter token from one language (vers) must not truncate another
	// language's token (versículo) during candidate matching.
	if (buildArgs.cross) out.sort((a, b) => (b.text?.length ?? 0) - (a.text?.length ?? 0));
	return out;
}

const defaultSystem = parseTranslationSystemsYaml(await readFile(resolve(translationsDir, "default.yaml"), "utf8")).default;

// Resolve conflicts while we still know which language supplied each name.
// Group by the whole ordered candidate list, never just its first member.
let tokenConflicts: TokenConflict[] = [];
function crossLanguageBooks() {
	type Name = {
		language: number;
		osis: Set<string>;
		spellings: Set<string>;
		boundaries: Set<string>;
		requireSpaces?: boolean;
		hasBefore: boolean;
	};
	const excludedNames = new Set(excludedSpellings.map(tokenKey));
	const names = new Map<string, Name>();
	const boundaries = new Map<string, Record<string, unknown>>([["{}", {}]]);
	for (const [language, source] of yamlData.sources.entries()) {
		const expansions = normalizeExpandCharacters(source.options);
		// The old combined parser also accepted the unnormalized Greek numeral sign.
		if (profile === "full" && langs[language] === "grc") (expansions["ʹ"] ??= []).push("ʹ");
		const books = mergeBooks(source);
		const sensitive = findMarkSensitiveNames(books);
		protectWordBoundaries(source.options.before_book_allowed_characters, books);
		const { before_book_allowed_characters, before_every_book, after_every_book } = source.options;
		const rules = { before_book_allowed_characters, before_every_book, after_every_book };
		const boundary = JSON.stringify(rules);
		boundaries.set(boundary, rules);
		// Preserve title marks on Latin titles such as 《Bel》, but never
		// use a script's no-space word boundary for a Latin abbreviation.
		const latinRules = { before_book_allowed_characters: { regexp: "[^\\p{L}\\p{M}]" }, before_every_book, after_every_book };
		const latinBoundary = JSON.stringify(latinRules);
		boundaries.set(latinBoundary, latinRules);
		for (const book of books) {
			// Only advertise readings the distributed parser can validate.
			const candidates = [book.osis].flat().filter(osis => !profile || defaultSystem.chapters[osis]);
			if (!candidates.length) continue;
			for (const spec of book.texts) {
				const mode = sensitive.has(spec.text) || spec.normalize === "none" || source.options.normalize === "none" ? "none" : "combining_characters";
				const variants = expandTextVariantsForYaml(spec.text, false, false, expansions);
				for (const text of expandNormalizedStrings(variants, mode)) {
					const key = tokenKey(text);
					if (!key || (profile && (!includeName(profile, text) || excludedNames.has(key) || Object.hasOwn(spacedNames, text.toLowerCase())))) continue;
					let name = names.get(key);
					if (!name) {
						name = { language, osis: new Set(), spellings: new Set(), boundaries: new Set(), hasBefore: false };
						names.set(key, name);
					}
					name.spellings.add(text);
					if (profile === "ascii") {
						name.boundaries.add("{}");
					} else if (/^[\x00-\x7f]+$/u.test(text)) {
						name.boundaries.add(latinBoundary);
					} else {
						name.boundaries.add(profile && !/\p{Script=Han}/u.test(text) ? "{}" : boundary);
					}
					if (buildArgs.conflicts === "first" && name.language !== language) continue;
					for (const osis of candidates) name.osis.add(osis);
					name.hasBefore ||= book.hasBefore;
				}
			}
		}
	}

	if (profile) {
		for (const [text, osis] of Object.entries(spacedNames)) {
			names.set(text, { language: 0, osis: new Set([osis]), spellings: new Set([text]), boundaries: new Set(["{}"]), hasBefore: false, requireSpaces: true });
		}
		for (const [osis, texts] of Object.entries(preferredNames)) {
			for (const text of texts) {
				if (!includeName(profile, text)) continue;
				const key = tokenKey(text);
				const spellings = names.get(key)?.spellings ?? new Set<string>();
				spellings.add(text);
				const rules = names.get(key)?.boundaries ?? new Set(["{}"]);
				names.set(key, { language: 0, osis: new Set([osis]), spellings, boundaries: rules, hasBefore: false });
			}
		}
	}
	const tokens = crossTokens(grammarSources, langs, names);
	tokenConflicts = tokens.conflicts;
	Object.assign(rawVariables, tokens.variables);
	translationRows = tokens.translations;

	// Try longer names before names embedded in them, including across languages.
	// Only separate names into different tiers if a shorter name could match inside.
	type Bucket = ReturnType<typeof mergeBooks>[number] & { tier: number; requireSpaces?: boolean; boundaries: Record<string, unknown> };
	const buckets = new Map<string, Bucket>();
	const tiers = new Map<string, number>();
	// A required space distinguishes "I Sa" from "Isa", but both must
	// come after longer spellings like "I Sa-mu-ên". Rank all spellings
	// by their compact key, with the spaced reading winning a tie.
	const ranked = [...names].map(([key, name]) => ({ key: tokenKey(key), name }));
	for (const { key, name } of ranked.sort((a, b) => a.key.length - b.key.length)) {
		let tier = 0;
		for (let i = 0; i < key.length; i++) {
			for (let j = i + 1; j <= key.length; j++) {
				const shorter = tiers.get(key.slice(i, j));
				if (shorter != null) tier = Math.max(tier, shorter + 1);
			}
		}
		tiers.set(key, tier);
		const osis = [...name.osis];
		// A shared spelling can have different word boundaries or title marks.
		// All of those ways to match it get the same ordered OSIS candidates.
		for (const boundary of name.boundaries) {
			const id = JSON.stringify([tier, osis, boundary, name.requireSpaces]);
			let bucket = buckets.get(id);
			if (!bucket) {
				bucket = { osis, texts: [], tier, requireSpaces: name.requireSpaces, boundaries: boundaries.get(boundary)!, groupKey: "", sourceId: buckets.size, hasBefore: false };
				buckets.set(id, bucket);
			}
			bucket.hasBefore ||= name.hasBefore;
			for (const text of name.spellings) bucket.texts.push({ text });
		}
	}
	return [...buckets.values()].sort((a, b) => b.tier - a.tier);
}

const processedBooks = buildArgs.cross
	? crossLanguageBooks()
	: combineAmbiguousNames(mergeBooks(yamlData.sources[0]));
// Combining marks and joiners are part of a word in scripts that use them.
function protectWordBoundaries(option: unknown, books: ReturnType<typeof mergeBooks>) {
	if (!isRecord(option) || typeof option.regexp !== "string" || !/^\[\^[^\]]*\\p\{L\}[^\]]*\]$/.test(option.regexp)) return;
	let pattern = option.regexp;
	if (!pattern.includes("\\p{M}") && books.some(book => book.texts.some(spec => /\p{M}/u.test(spec.text.normalize("NFC"))))) {
		pattern = `${pattern.slice(0, -1)}\\p{M}]`;
	}
	if (!pattern.includes("\\u200c") && books.some(book => book.texts.some(spec => /[\u200c\u200d]/u.test(spec.text)))) {
		pattern = `${pattern.slice(0, -1)}\\u200c\\u200d]`;
	}
	option.regexp = pattern;
}
if (!buildArgs.cross || profile) protectWordBoundaries(rawOptions.before_book_allowed_characters, processedBooks);
const prefixIndex = buildArgs.bookPrefixes ? new BookPrefixIndex() : undefined;
const bookRegexps = buildBookRegexps(
	processedBooks,
	rawOptions,
	normalizeMode,
	replaceSpacesWith,
	buildArgs.cross,
	prefixIndex
);

const { texts: translationTexts, aliases: translationAliases } = parseTranslationRows(translationRows);
const translationPattern = buildTranslationPattern(translationTexts, normalizeMode, replaceSpacesWith);
// A short translation code must not replace part of a longer word.
const translationMatch = buildArgs.cross
	? `(?<![\\p{L}\\p{M}])(?:${translationPattern})(?![\\p{L}\\p{M}\\p{N}_])`
	: `${translationPattern}\\b`;
const translationsRegexps = translationPattern ? [unicodeAwareRegExp(translationMatch, "gi")] : [];

async function loadTranslationSystems(): Promise<Record<string, any>> {
	const systems: Record<string, any> = {};
	systems.default = defaultSystem;

	const neededSystems = new Set<string>();
	for (const row of translationRows) {
		if (!row) continue;
		if (typeof row === "string") {
			const parts = row.split(",");
			const system = (parts[2] || "").trim();
			if (system) neededSystems.add(system);
			continue;
		}
		if (typeof row === "object") {
			const system = (row as { system?: string }).system?.trim();
			if (system) neededSystems.add(system);
		}
	}

	// Optional per-language systems: generated ones first, then hand-curated ones, which win.
	const languageSystems: Record<string, any> = {};
	const languageSystemsDir = resolve(__dirname, "../translations");
	// Load lower-priority systems first so earlier languages win a key collision.
	for (const lang of profile ? [] : [...langs].reverse()) {
		for (const path of [resolve(languageSystemsDir, "gen", `${lang}.js`), resolve(languageSystemsDir, `${lang}.js`)]) {
			try {
				Object.assign(languageSystems, parseTranslationSystemsLiteral(await readFile(path, "utf8")));
			} catch {
				// Each source is optional.
			}
		}
	}
	for (const system of neededSystems) {
		if (system === "default" || system === "current") continue;
		if (system in languageSystems) continue;
		const systemPath = resolve(translationsDir, `${system}.yaml`);
		try {
			const systemSource = await readFile(systemPath, "utf8");
			const systemObj = parseTranslationSystemsYaml(systemSource);
			if (!systemObj || typeof systemObj !== "object" || !(system in systemObj)) {
				throw new Error(`Missing translation system "${system}" in ${systemPath}`);
			}
			Object.assign(systems, systemObj);
		} catch (err) {
			if ((err as NodeJS.ErrnoException)?.code === "ENOENT") {
				throw new Error(`Missing translation system file for "${system}" at ${systemPath}`);
			}
			throw err;
		}
	}

	Object.assign(systems, languageSystems);
	return systems;
}

const translationSystems = await loadTranslationSystems();

const translationsClass = {
	aliases: {
		...translationAliases,
		current: { system: "current", osis: "" },
		default: { system: "default", osis: "" }
	},
	current_system: "default",
	systems: {
		current: {},
		...translationSystems
	}
};

// An empty field after conflict resolution must not reintroduce its
// single-language default through a grammar fallback.
const disabledToken = "\\x1f\\x1f\\x1f";
const fallback = (token: string) => buildArgs.cross ? disabledToken : token;
const nextVariable = getVariable("next");
const nextPattern = nextVariable.length > 0
	? buildVariablePatternsForRegexp(
		expandVariableCharacters(nextVariable),
		normalizeMode,
		replaceSpacesWith,
		trailingDotsMode
	)
	: "";

// Counters are suffixes, without the optional punctuation or trailing
// spaces of standalone chapter and verse words. Keep the match end exact.
function counterPattern(key: string): string {
	const names = getVariable(key);
	if (!names.length) return "";
	return buildVariablePatternsForRegexp(expandVariableCharacters(names), normalizeMode, replaceSpacesWith, "as_is");
}

const chapterSuffix = counterPattern("chapter_suffix");
const psalmSuffix = counterPattern("psalm_suffix");
const verseSuffix = counterPattern("verse_suffix");
const counterSuffix = [chapterSuffix, psalmSuffix, verseSuffix].filter(Boolean).join("|");

const grammarSpaces = { regexp: " ", replacement: "\\s+" };

const abPatternRaw = decodeAsciiHex(
	buildVariablePatternsForRegexp(
		expandVariableCharacters(stripRegexpAfter(getVariable("ab"))),
		normalizeMode,
		grammarSpaces,
		"as_is"
	) || fallback("[a-e]")
);

// A verse marker can follow a verse part directly, as in "16a절".
// Keep the normal word boundary everywhere else.
const markedPart = verseSuffix ? `(?:${abPatternRaw})[\\s*]*(?:${verseSuffix})` : "";

function buildMatchEndSplitPattern() {
	const matchEndMode: "as_is" | "optional" = "as_is";
	const title = buildVariablePattern(
		expandVariableCharacters(getVariable("title")),
		normalizeMode,
		replaceSpacesWith,
		matchEndMode
	);
	const ff = buildVariablePatternsForRegexp(
		expandVariableCharacters(getVariable("ff")),
		normalizeMode,
		replaceSpacesWith,
		matchEndMode
	);
	const ab = buildVariablePatternsForRegexp(
		expandVariableCharacters(getVariable("ab")),
		normalizeMode,
		replaceSpacesWith,
		matchEndMode
	);
	const control = buildVariablePatternsForRegexp(
		expandVariableCharacters(getVariable("match_end_split_control")),
		normalizeMode,
		replaceSpacesWith,
		matchEndMode
	);
	const final = buildVariablePatternsForRegexp(
		expandVariableCharacters(getVariable("match_end_split_final")),
		normalizeMode,
		replaceSpacesWith,
		matchEndMode
	);
	const parts: string[] = [];
	if (counterSuffix) {
		// Keep a following ff or next token in the same match. Once the
		// counter consumes the digit, a later digit-led branch can't match it.
		const counters = [counterSuffix, markedPart].filter(Boolean).join("|");
		const following = [nextPattern, ff].filter(Boolean).join("|");
		const tail = following ? `(?:[\\s*]*(?:${following})(?:[\\s*]*\\.)?)?` : "";
		parts.push(`\\d[\\s*]*(?:${counters})${tail}`);
	}
	if (title) parts.push(`\\d\\W*(?:${title})`);
	if (nextPattern) {
		parts.push(`\\d\\W*(?:${nextPattern})(?:[\\s*]*\\.)?`);
	}
	if (ff) parts.push(`\\d\\W*(?:${ff})(?:[\\s*]*\\.)?`);
	if (ab) parts.push(`\\d[\\s*]*(?:${ab})`);
	parts.push(control, final);
	return parts.join("|");
}

function buildBookRegexpFromPattern(patternString: string): RegExp {
	const beforeChars = getOptionRegexp("before_book_allowed_characters");
	const afterChars = getOptionRegexp("after_book_allowed_characters");
	const beforeEveryBook = getOptionRegexp("before_every_book");
	const afterEveryBook = getOptionRegexp("after_every_book");
	const regexPattern = `(?:^|(?<=${beforeChars}))${beforeEveryBook}(${patternString})${afterEveryBook}(?:(?=${afterChars})|$)`;
	return new RegExp(regexPattern, "giu");
}

function buildOrdinalPsalmsRegexp(ordinals: unknown[]): RegExp | null {
	let texts: string[] = [];
	let betweenRegexp = "\\s+";
	const ordinalSpecs: Array<{ numbers: number[]; after: string[] }> = [];
	let defaultAfter: string[] = [];
	let allowRange = false;

	for (const item of ordinals) {
		if (!isRecord(item)) continue;
		if (item.range === true) allowRange = true;
		const textsRaw = item.texts;
		if (Array.isArray(textsRaw)) {
			texts = textsRaw.map((text) => String(text));
		}
		const between = item.between;
		if (isRecord(between) && typeof between.regexp === "string") {
			betweenRegexp = between.regexp;
		}
		const afterRaw = item.after;
		if (afterRaw != null) {
			const after = (Array.isArray(afterRaw) ? afterRaw : [afterRaw]).map((v) => String(v));
			const numbersRaw = item.numbers;
			if (numbersRaw != null) {
				const numbers = (Array.isArray(numbersRaw) ? numbersRaw : [numbersRaw]).map((v) => Number(v));
				ordinalSpecs.push({ numbers, after });
			} else {
				defaultAfter = after;
			}
		}
	}

	if (!texts.length || (ordinalSpecs.length === 0 && defaultAfter.length === 0)) return null;

	const numberSuffixes = new Map<number, string[]>();
	for (const spec of ordinalSpecs) {
		for (const num of spec.numbers) {
			numberSuffixes.set(num, spec.after);
		}
	}

	const digitRules = new Map<number, string[]>();
	for (const spec of ordinalSpecs) {
		const digits = new Set(spec.numbers.map((num) => Math.abs(num) % 10));
		if (digits.size !== 1) continue;
		const [digit] = digits;
		if (digit !== 1 && digit !== 2 && digit !== 3) continue;
		const teen = digit === 1 ? 11 : digit === 2 ? 12 : 13;
		if (spec.numbers.includes(teen)) continue;
		if (!digitRules.has(digit)) {
			digitRules.set(digit, spec.after);
		}
	}

	const ordinalStrings: string[] = [];
	for (let i = 1; i <= 151; i += 1) {
		let suffixes = numberSuffixes.get(i);
		if (!suffixes) {
			const mod100 = i % 100;
			const isTeen = mod100 === 11 || mod100 === 12 || mod100 === 13;
			const digitRule = !isTeen ? digitRules.get(i % 10) : undefined;
			suffixes = digitRule ?? defaultAfter;
		}
		if (!suffixes || suffixes.length === 0) continue;
		for (const suffix of suffixes) {
			ordinalStrings.push(`${i} ${suffix}`);
		}
	}
	if (ordinalStrings.length === 0) return null;

	const ordinalPattern = buildRecursive(ordinalStrings, 1, normalizeMode, replaceSpacesWith);
	const textPattern = buildRecursive(texts, 1, normalizeMode, replaceSpacesWith);
	// A single ordinal suffix can apply to both endpoints, as in "22–23. zsoltár".
	const start = allowRange ? "(?<!\\d)(?:\\d{1,3}\\s*[-–—]\\s*)?" : "";
	const patternString = `${start}${ordinalPattern}${betweenRegexp}${textPattern}`;
	return buildBookRegexpFromPattern(patternString);
}

function buildPassageComponentsPattern() {
	const parts: string[] = [];
	const add = (pattern: string) => {
		if (pattern) parts.push(pattern);
	};
	add(buildVariablePatternsForRegexp(
		expandVariableCharacters(getVariable("chapter")),
		normalizeMode,
		replaceSpacesWith,
		trailingDotsMode
	));
	add(buildVariablePatternsForRegexp(
		expandVariableCharacters(getVariable("verse")),
		normalizeMode,
		replaceSpacesWith,
		trailingDotsMode
	));
	add(buildVariablePatternsForRegexp(
		expandVariableCharacters(getVariable("ff")),
		normalizeMode,
		replaceSpacesWith,
		trailingDotsMode
	));
	add(counterSuffix);
	add(markedPart);
	if (nextPattern) {
		add(nextPattern);
	}
	add(buildVariablePatternsForRegexp(
		expandVariableCharacters(getVariable("and")),
		normalizeMode,
		replaceSpacesWith,
		trailingDotsMode
	));
	add(buildVariablePatternsForRegexp(
		expandVariableCharacters(getVariable("to")),
		normalizeMode,
		replaceSpacesWith,
		trailingDotsMode
	));
	if (parts.length === 0) return "";
	return `(?:${parts.join("|")})`;
}

function buildEscapedPassagePattern() {
	const prePassageAllowed = getOptionRegexp("before_passage_allowed_characters");
	const validCharacters = getOptionRegexp("after_book_allowed_characters");
	const title = buildVariablePattern(
		expandVariableCharacters(getVariable("title")),
		normalizeMode,
		replaceSpacesWith,
		trailingDotsMode
	);
	const ab = buildVariablePatternsForRegexp(
		expandVariableCharacters(getVariable("ab")),
		normalizeMode,
		replaceSpacesWith,
		trailingDotsMode
	);
	const passageComponents = buildPassageComponentsPattern();
	const pattern = String.raw`
	(?:^|${prePassageAllowed})
		(
			(?:
				  (?: ch (?: apters? | a?pts?\.? | a?p?s?\.? )? \s*
					\d+ \s* (?: [\u2013\u2014\-] | through | thru | to) \s* \d+ \s*
					(?: from | of | in ) (?: \s+ the \s+ book \s+ of )?\s* )
				| (?: ch (?: apters? | a?pts?\.? | a?p?s?\.? )? \s*
					\d+ \s*
					(?: from | of | in ) (?: \s+ the \s+ book \s+ of )?\s* )
				| (?: \d+ (?: th | nd | st ) \s*
					ch (?: apter | a?pt\.? | a?p?\.? )? \s*
					(?: from | of | in ) (?: \s+ the \s+ book \s+ of )? \s* )
			)?
			\x1f(\d+)(?:/\d+)?\x1f
				(?:
				    /\d+\x1f
				  | ${validCharacters}
				  | ${title} (?![a-z])
				  | ${passageComponents}
				  | ${ab} (?!\w)
				  | $
				 )+
		)
	`.replace(/\s+/g, "");
	return decodeAsciiHex(pattern);
}

const ordinalPatterns = grammarSources.map(source => buildOrdinalPsalmsRegexp(source.ordinals))
	.filter((pattern): pattern is RegExp => pattern !== null);

const firstPattern = decodeAsciiHex(buildVariablePattern(
	expandVariableCharacters(getVariable("first")),
	normalizeMode,
	replaceSpacesWith,
	trailingDotsMode
));
const secondPattern = decodeAsciiHex(buildVariablePattern(
	expandVariableCharacters(getVariable("second")),
	normalizeMode,
	replaceSpacesWith,
	trailingDotsMode
));
const thirdPattern = decodeAsciiHex(buildVariablePattern(
	expandVariableCharacters(getVariable("third")),
	normalizeMode,
	replaceSpacesWith,
	trailingDotsMode
));
const andPattern = decodeAsciiHex(buildVariablePattern(
	expandVariableCharacters(getVariable("and")),
	normalizeMode,
	replaceSpacesWith,
	trailingDotsMode
));
const toPatternRegexp = decodeAsciiHex(buildVariablePattern(
	expandVariableCharacters(getVariable("to")),
	normalizeMode,
	replaceSpacesWith,
	trailingDotsMode
));

const regexClass = {
	languages: profile ? combinedPrefixes : langs,
	translations: translationsRegexps,
	first: unicodeAwareRegExp(`${firstPattern}`),
	second: unicodeAwareRegExp(`${secondPattern}`),
	third: unicodeAwareRegExp(`${thirdPattern}`),
	range_and: unicodeAwareRegExp(
		`(?:[&\\u2013\\u2014-]|${andPattern || disabledToken}|${toPatternRegexp || disabledToken})`
	),
	range_only: unicodeAwareRegExp(
		`(?:[\\u2013\\u2014-]|${toPatternRegexp || disabledToken})`
	),
	match_end_split: unicodeAwareRegExp(decodeAsciiHex(buildMatchEndSplitPattern()), 'gi'),
	control: /[\x1e\x1f]/g,
	escaped_passage: unicodeAwareRegExp(buildEscapedPassagePattern(), 'giu'),
	pre_book: buildPreBook(getOptionRegexp("before_book_allowed_characters")),
	pre_number_book: buildPreNumberBook(getOptionRegexp("before_book_allowed_characters")),
	post_book: buildPostBook(getOptionRegexp("after_book_allowed_characters")),
	all_books: [
		{
			osis: ["Ps"],
			testament: "a",
			extra: "2",
			regexp: /\b(Ps151)(?=\.1\b)/g
		},
		...(() => {
			const ordered: any[] = [];
			let addedOrdinals = false;
			for (const book of bookRegexps) {
				const osis = Array.isArray(book.osis) ? book.osis : [book.osis];
				if (osis.length === 1 && osis[0] === "Ps") {
					for (const psOrdinalRegexp of addedOrdinals ? [] : ordinalPatterns) {
						ordered.push({
							osis: ["Ps"],
							testament: "oa",
							testament_books: { Ps: "oa" },
							extra: "1",
							regexp: psOrdinalRegexp
						});
					}
					addedOrdinals = true;
					ordered.push({
						osis: ["Ps"],
						testament: "oa",
						testament_books: { Ps: "oa" },
						...(book.prefix_group !== undefined && { prefix_group: book.prefix_group }),
						regexp: book.regexp
					});
					continue;
				}
				ordered.push(book);
			}
			return ordered;
		})()
	]
};

type VariableItem = {
	text?: string;
	regexp?: string;
	regexp_after?: string;
	normalize?: "none" | "combining_characters";
};

function expandTrailingDotVariants(variable: string[] | VariableItem[]) {
	if (!variable || variable.length === 0) return variable;
	const items = normalizeVariableItems(variable);
	const out: VariableItem[] = [];
	for (const item of items) {
		out.push(item);
		if (item.text) {
			const value = String(item.text);
			if (value.endsWith(".")) {
				out.push({ ...item, text: value.slice(0, -1) });
			}
		}
	}
	return out;
}

function stripRegexpAfter(variable: string[] | VariableItem[]) {
	if (!variable || variable.length === 0) return variable;
	return normalizeVariableItems(variable).map((item) => {
		const { regexp_after, ...rest } = item;
		return rest;
	});
}

function buildGrammarPattern(
	variable: string[] | VariableItem[],
	includeTrailingDotVariants = false,
	includeRegexpAfter = true
) {
	let normalized = variable;
	if (includeTrailingDotVariants) {
		normalized = expandTrailingDotVariants(normalized);
	}
	if (!includeRegexpAfter) {
		normalized = stripRegexpAfter(normalized);
	}
	return buildVariablePatternsForRegexp(
		expandVariableCharacters(normalized),
		normalizeMode,
		grammarSpaces,
		trailingDotsMode
	);
}

function decodeAsciiHex(pattern: string): string {
	return pattern.replace(/\\x([0-9a-fA-F]{2})/g, (match, hex) => {
		const code = Number.parseInt(hex, 16);
		const isDigit = code >= 0x30 && code <= 0x39;
		const isUpper = code >= 0x41 && code <= 0x5a;
		const isLower = code >= 0x61 && code <= 0x7a;
		if (isDigit || isUpper || isLower) {
			return String.fromCharCode(code);
		}
		return match;
	});
}

const andPatternBase = decodeAsciiHex(buildGrammarPattern(getVariable("and"), true));
const andPatternWithAmp = andPatternBase
	? `(?:${andPatternBase}|&)`
	: "&";
const chapterPattern = decodeAsciiHex(buildGrammarPattern(getVariable("chapter"), true) || fallback("chapter"));
const versePattern = decodeAsciiHex(buildGrammarPattern(getVariable("verse"), true) || fallback("verse"));
const ffPattern = decodeAsciiHex(buildGrammarPattern(getVariable("ff")) || fallback("ff"));
const titlePattern = decodeAsciiHex(buildGrammarPattern(getVariable("title")) || fallback("title"));
const toPattern = decodeAsciiHex(buildGrammarPattern(getVariable("to")) || fallback("-"));
const nextPatternGrammar = nextVariable.length > 0
	? decodeAsciiHex(buildGrammarPattern(nextVariable))
	: disabledToken;
const partBoundary = verseSuffix ? `(?:(?=${verseSuffix})|(?!\\p{L}))` : "(?!\\p{L})";
const grammarOptions = {
	...(numberPrefix ? { number_prefix: unicodeAwareRegExp(`^[${numberPrefix}](?=[\\s*]*\\d)[\\s*]*`, "u") } : {}),
	...(chapterSuffix ? { chapter_suffix: unicodeAwareRegExp(`^[\\s*]*(?:${chapterSuffix})`, "iu") } : {}),
	...(psalmSuffix ? { psalm_suffix: unicodeAwareRegExp(`^(?:${psalmSuffix})`, "iu") } : {}),
	...(verseSuffix ? { verse_suffix: unicodeAwareRegExp(`^[\\s*]*(?:${verseSuffix})`, "iu") } : {}),
	ab: unicodeAwareRegExp(`^(?:${abPatternRaw})${partBoundary}`, "iu"),
	and: unicodeAwareRegExp(`^(?:${andPatternWithAmp})`, "i"),
	c_explicit: unicodeAwareRegExp(`^[\\s*]*(?:${chapterPattern})[\\s*]*`, "i"),
	c_sep_eu: /^\x1f\x1f\x1f/i,
	c_sep_us: /^\x1f\x1f\x1f/i,
	cv_sep_weak: /^(?:[\s*]*["'][\s*]*|[\s*])+/i,
	cv_sep_eu: /^[\s*]*,+[\s*]*/i,
	cv_sep_us: extraCvSeparatorsClass
		? unicodeAwareRegExp(`^[\\s*]*(?:[:${extraCvSeparatorsClass}]+|\\.(?!\\s*\\.\\s*\\.))[\\s*]*`, "i")
		: /^[\s*]*(?::+|\.(?!\s*\.\s*\.))[\s*]*/i,
	ff: unicodeAwareRegExp(`^[\\s*]*(?:${ffPattern})(?![\\p{L}\\p{N}])(?:\\.(?!\\s*\\.))?`, "iu"),
	in_book_of: /^[\s*]*(?:from|of|in)[\s*]*(?:the[\s*]*book[\s*]*of[\s*]*)?/i,
	next: unicodeAwareRegExp(`^(?:${nextPatternGrammar})`, "i"),
	ordinal: /^(?:th|st|nd|rd)/i,
	range: unicodeAwareRegExp(`^[\\s*]*(?:[\\-–—]|${toPattern})+[\\s*]*`, "i"),
	sequence_eu: unicodeAwareRegExp(
		`^(?:[;/:&\\-–—~\\s*]|\\.(?!\\s*\\.\\s*\\.)${andPatternBase ? `|${andPatternBase}` : ""})+`,
		"i"
	),
	sequence_us: unicodeAwareRegExp(
		`^(?:[,;/:&\\-–—~\\s*]|\\.(?!\\s*\\.\\s*\\.)${andPatternBase ? `|${andPatternBase}` : ""})+`,
		"i"
	),
	space: /^[\s*]+/,
	title: unicodeAwareRegExp(`^[\\s*]*(?:${titlePattern})(?!\\p{L})[\\s*]*`, "iu"),
	v_explicit: unicodeAwareRegExp(`^[\\s*]*(?:${versePattern})[\\s*]*(?!\\p{L})`, "iu")
};

//console.log("processedBooks", processedBooks);

function formatValue(value: any, indentLevel = 0): string {
	const indent = "  ".repeat(indentLevel);
	const nextIndent = "  ".repeat(indentLevel + 1);

	if (value instanceof RegExp) {
		return value.toString();
	}
	if (Array.isArray(value)) {
		if (value.length === 0) return "[]";
		const items = value.map((item) => formatValue(item, indentLevel + 1));
		if (items.every((item) => !item.includes("\n"))) {
			return `[${items.join(", ")}]`;
		}
		return `[\n${nextIndent}${items.join(`,\n${nextIndent}`)}\n${indent}]`;
	}
	if (typeof value === "object" && value !== null) {
		if (value.prefix_group !== undefined && value.regexp instanceof RegExp) {
			const { regexp, ...book } = value;
			return `lazyBook(${formatValue(book, indentLevel)}, ${JSON.stringify(regexp.source)}, "${regexp.flags}")`;
		}
		const entries = Object.entries(value);
		if (entries.length === 0) return "{}";
		const lines = entries.map(([key, val]) => {
			const safeKey = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
			return `${nextIndent}${safeKey}: ${formatValue(val, indentLevel + 1)}`;
		});
		if (entries.length <= 2 && lines.every((line) => !line.includes("\n"))) {
			const inlineLines = lines.map((line) => line.trim());
			return `{ ${inlineLines.join(", ")} }`;
		}
		return `{\n${lines.join(",\n")}\n${indent}}`;
	}
	if (typeof value === "string") {
		return JSON.stringify(value);
	}
	return String(value);
}

function formatClass(className: string, props: Record<string, any>, postInitLines: string[] = [], methods = ""): string {
	const lines: string[] = [];
	lines.push(`var ${className} = class {`);
	lines.push("  constructor() {");
	for (const [key, value] of Object.entries(props)) {
		const formatted = formatValue(value, 2);
		const formattedLines = formatted.split("\n");
		if (formattedLines.length === 1) {
			lines.push(`    this.${key} = ${formattedLines[0]};`);
		} else {
			lines.push(`    this.${key} = ${formattedLines[0]}`);
			for (let i = 1; i < formattedLines.length; i++) {
				lines.push(`    ${formattedLines[i]}`);
			}
			lines[lines.length - 1] = `${lines[lines.length - 1]};`;
		}
	}
	for (const line of postInitLines) {
		lines.push(`    ${line}`);
	}
	lines.push("  }");
	if (methods) lines.push(methods);
	lines.push("};");
	return lines.join("\n");
}

// RegExp literals are expensive to load even if the input will never
// select them. Compile each candidate on demand, preserving the RegExp
// property expected by older cores and by structuredClone.
const indexed = prefixIndex && bookRegexps.some(book => book.prefix_group !== undefined);
const lazyBookOutput = indexed ? `const bookPrefixes = ${JSON.stringify(prefixIndex.lookup)};

function lazyBook(book, source, flags) {
  return Object.defineProperty(book, "regexp", {
    enumerable: true, configurable: true,
    get() {
      const value = new RegExp(source, flags);
      Object.defineProperty(this, "regexp", { value, writable: true });
      return value;
    }
  });
}
` : "";
// match_books calls book_candidates once before replacing book names.
// The module shares the lookup across parser instances. Only the set of
// candidate groups belongs to a particular input. An empty set still allows
// patterns without a prefix_group, such as ordinal Psalms and custom books.
const candidateMethod = indexed ? String.raw`  // Scan every offset for prefixes, including short names like "Jn".
  // Fold case and remove spaces just as the builder does ("1 John" -> "1JOH").
  // A hit only selects patterns to try. The original regexps still decide
  // case, spacing, boundaries and precedence on the unmodified input.
  book_candidates(text) {
    const found = new Set();
    const compact = text.replace(/\s+/gu, "").toLowerCase().toUpperCase();
    for (let i = 0; i < compact.length; i++) {
      for (let n = 1; n <= ${BookPrefixIndex.width} && i + n <= compact.length; n++) {
        const groups = bookPrefixes[compact.slice(i, i + n)];
        if (typeof groups === "number") found.add(groups);
        else if (Array.isArray(groups)) for (const group of groups) found.add(group);
      }
    }
    return found;
  }` : "";
const regexpsClassOutput = lazyBookOutput + formatClass("bcv_regexps", {
	books: [],
	...regexClass
}, [], candidateMethod);
const translationsClassOutput = formatClass("bcv_translations", translationsClass, [
	"this.systems.current = structuredClone(this.systems.default);"
]);
const grammarOptionsOutput = `var bcv_grammar_options_default = ${formatValue(grammarOptions, 0)};\n`;
const bundleOutput = `var regexps = bcv_regexps;
var translations = bcv_translations;
var grammar_options = bcv_grammar_options_default;
export {
  grammar_options,
  regexps,
  translations
};`;


const outputNormalizeWhitespace = (value: string) => value.replace(/\s+/gu, " ").trim();
const normalizeComposed = (value: string) => value.normalize("NFC");
const crossNames = new Set<string>();
const bookVariants = processedBooks.map((book) => {
	const seen = buildArgs.cross ? crossNames : new Set<string>();
	const texts: string[] = [];
	for (const item of book.texts as Array<{ text: string; normalize?: "none" }>) {
		const base = outputNormalizeWhitespace(normalizeComposed(String(item.text)));
		if (seen.has(base)) continue;
		seen.add(base);
		texts.push(base);
	}
	return {
		osis: book.osis,
		texts
	};
}).filter(book => book.texts.length > 0);
const yamlOutput = YAML.stringify(bookVariants, { lineWidth: 0 });
const outputLang = buildArgs.outputLang;
const outputFileBase = langCodeToFileBase(outputLang);
const conflictOutput = buildArgs.cross && !profile ? `\nexport const token_conflicts = ${JSON.stringify(tokenConflicts)};` : "";
const jsOutput = `${regexpsClassOutput}\n\n${translationsClassOutput}\n\n${grammarOptionsOutput}${bundleOutput}${conflictOutput}`;

// Keep the usual data module usable with any compatible core. A custom build
// also produces a portable ESM parser with the selected languages built in.
if (buildArgs.cross || buildArgs.core) {
	const core = buildArgs.core ? resolve(buildArgs.core) : "bible-passage-reference-parser/esm/bcv_parser.js";
	const parser = `
import { bcv_parser as BaseParser } from ${JSON.stringify(core)};
class bcv_parser extends BaseParser {
	constructor() { super({ regexps, translations, grammar_options }); }
}
export { bcv_parser, bcv_parser as default };`;
	await build({
		stdin: { contents: jsOutput + parser, resolveDir: __dirname, sourcefile: outputFileBase + ".js" },
		bundle: true, format: "esm", target: "es2022", charset: "utf8", minifyWhitespace: true,
		outfile: resolve(__dirname, "../dist", outputFileBase + ".mjs")
	});
	console.log(`Built dist/${outputFileBase}.mjs (${langs.join(", ")}, conflicts: ${buildArgs.conflicts})`);
}

await mkdir(namesDir, { recursive: true });
await mkdir(langOutputDir, { recursive: true });
await writeFile(resolve(namesDir, `${outputFileBase}.yaml`), yamlOutput, "utf8");
await writeFile(resolve(langOutputDir, `${outputFileBase}.js`), jsOutput, "utf8");
