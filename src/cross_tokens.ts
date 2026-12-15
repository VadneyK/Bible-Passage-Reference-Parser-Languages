import { parseRow, type TranslationRow } from "./translations";
import { expandNormalizedStrings } from "./regexps";

type Variable = { text?: string; regexp?: string; regexp_after?: string; normalize?: "none" | "combining_characters" };
type Source = { variables: Record<string, unknown>; options: Record<string, unknown>; translations: TranslationRow[] };

// Only tokens used by the parser claim spellings. YAML anchors used to
// construct names ("gospel", "book", etc.) are not standalone tokens.
const tokenFields = [
	"and", "to", "chapter", "verse", "title", "ab",
	"ff", "next", "chapter_suffix", "verse_suffix", "psalm_suffix"
];

export function tokenKey(text: string): string {
	return text.normalize("NFC").toLowerCase().replace(/\s+/gu, "");
}

// Resolve incompatible definitions at build time. Existing ambiguities
// inside one language remain intact. Book alternatives are collected
// separately, in the same language order, by the book builder.
type Name = { language: number; spellings: Set<string>; requireSpaces?: boolean };
type Owner = { language: number; role: string };
export type TokenConflict = { text: string; kept: string; ignored: string };

export function crossTokens(sources: Source[], codes: string[], books: Map<string, Name>) {
	const owners = new Map<string, Owner & { roles: Set<string> }>();
	const variables: Record<string, Variable[]> = {};
	const translations: TranslationRow[] = [];
	const conflicts = new Map<string, TokenConflict>();
	const label = ({ language, role }: Owner) => `${codes[language]}:${role}`;

	function record(text: string, kept: Owner, ignored: Owner) {
		if (kept.role === ignored.role) return;
		const row = { text: text.replace(/^\0/u, ""), kept: label(kept), ignored: label(ignored) };
		conflicts.set(JSON.stringify(row), row);
	}

	function accepts(text: string, language: number, role: string): boolean {
		const key = text.startsWith("\0") ? text : tokenKey(text);
		const prior = owners.get(key);
		if (prior) {
			// A counter and its corresponding explicit word are compatible.
			// Japanese uses 章 in both positions, Chinese as a suffix.
			const paired = role.endsWith("_suffix") ? role.slice(0, -7) : role + "_suffix";
			if (prior.language === language || (!prior.roles.has(role) && prior.roles.has(paired))) {
				prior.roles.add(role);
				return true;
			}
			if (!prior.roles.has(role)) record(text, prior, { language, role });
			return false;
		}
		const book = books.get(key);
		if (book && book.language < language) {
			record(text, { language: book.language, role: "book" }, { language, role });
			return false;
		}
		owners.set(key, { language, role, roles: new Set([role]) });
		return true;
	}

	for (const [language, source] of sources.entries()) {
		const prefix = source.options.number_prefix;
		const beforeNumber = typeof prefix === "string" && prefix
			? `(?=${prefix.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")}[\\s*]*\\d)|` : "";
		for (const field of tokenFields) {
			const items = source.variables[field];
			if (!Array.isArray(items)) continue;
			const target = variables[field] ??= [];
			for (const raw of items) {
				const item: Variable = typeof raw === "object" ? raw : { text: String(raw) };
				// Arbitrary regexps are opaque. Only identical patterns compete.
				if (item.regexp) {
					if (!accepts("\0" + item.regexp, language, field)) continue;
					// Preserve an earlier language's explicit Psalm title reading
					// where a later counter also accepts the spaced title.
					let regexp = item.regexp;
					if (field === "psalm_suffix") {
						for (const title of variables.title ?? []) {
							if (!title.text || owners.get(tokenKey(title.text))?.language === language) continue;
							if (!new RegExp(`^(?:${regexp})$`, "u").test(" " + title.text)) continue;
							const literal = title.text.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
							regexp = `(?![\\s*]+${literal}${title.regexp_after ?? ""})(?:${regexp})`;
						}
					}
					target.push({ ...item, regexp });
					continue;
				}
				if (!item.text) continue;
				const mode = item.normalize === "none" || source.options.normalize === "none" ? "none" : "combining_characters";
				for (const text of expandNormalizedStrings([item.text], mode)) {
					const literal = source.options.trailing_dots_in_variables === "optional" && text.length > 1
						? text.replace(/\.$/u, "") : text;
					if (!accepts(literal, language, field)) continue;
					// Avoid matching a shorter word at the start of a longer word
					// while finding candidate passages. Counters can precede particles.
					const wordEnd = !field.endsWith("_suffix") && /\p{L}$/u.test(literal)
						? `(?:${beforeNumber}(?![\\p{L}\\p{M}]))` : "";
					target.push({ ...item, text, normalize: "none", regexp_after: (item.regexp_after ?? "") + wordEnd });
				}
			}
		}
		for (const row of source.translations) {
			const parsed = parseRow(row);
			if (parsed && accepts(parsed.text, language, "translation")) translations.push(row);
		}
	}
	for (const [key, owner] of owners) {
		const book = books.get(key);
		if (!book || owner.language >= book.language) continue;
		// An optional-space variant can conflict even though the actual
		// spelling is distinct (Polish "oraz" and Spanish "Or Az").
		for (const spelling of book.spellings) {
			if (/\s/u.test(spelling)) continue;
			record(spelling, owner, { language: book.language, role: "book" });
			book.spellings.delete(spelling);
		}
		if (book.spellings.size === 0) books.delete(key);
		else book.requireSpaces = true;
	}
	return { variables, translations, conflicts: [...conflicts.values()] };
}
