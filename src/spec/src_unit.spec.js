import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { copyFile, mkdtemp, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const repoRoot = resolve(".");

async function compileModule(srcRelPath, outDir, external = []) {
	const srcPath = resolve(repoRoot, srcRelPath);
	const outPath = join(outDir, srcRelPath.replace(/^src\//, "").replace(/\.ts$/, ".mjs"));
	await execFileAsync("npx", [
		"esbuild",
		srcPath,
		"--bundle",
		"--target=es2022",
		"--platform=node",
		"--format=esm",
		...external.flatMap((e) => [`--external:${e}`]),
		`--outfile=${outPath}`
	], {
		maxBuffer: 50 * 1024 * 1024
	});
	return outPath;
}

describe("src contracts", () => {
	let tempDir = "";
	let books = null;
	let regexps = null;
	let bookRegexps = null;
	let translations = null;
	let args = null;
	let loader, overrides = null;

	before(async () => {
		const tempRoot = join(repoRoot, ".tmp");
		await mkdir(tempRoot, { recursive: true });
		tempDir = await mkdtemp(join(tempRoot, "bprp-src-unit-"));
		const booksPath = await compileModule("src/books.ts", tempDir);
		const regexpsPath = await compileModule("src/regexps.ts", tempDir);
		const bookRegexpsPath = await compileModule("src/book_regexps.ts", tempDir);
		const translationsPath = await compileModule("src/translations.ts", tempDir, ["yaml"]);
		const argsPath = await compileModule("src/args.ts", tempDir);
		const loaderPath = await compileModule("src/loader.ts", tempDir);
		const overridesPath = await compileModule("src/overrides.ts", tempDir, ["yaml"]);
		await mkdir(join(tempDir, "lang"), { recursive: true });
		await copyFile(resolve(repoRoot, "lang", "eng.js"), join(tempDir, "lang", "eng.js"));
		await copyFile(resolve(repoRoot, "lang", "spa.js"), join(tempDir, "lang", "spa.js"));
		await copyFile(resolve(repoRoot, "lang", "con_.js"), join(tempDir, "lang", "con_.js"));
		books = await import(pathToFileURL(booksPath).href);
		regexps = await import(pathToFileURL(regexpsPath).href);
		bookRegexps = await import(pathToFileURL(bookRegexpsPath).href);
		translations = await import(pathToFileURL(translationsPath).href);
		args = await import(pathToFileURL(argsPath).href);
		loader = await import(pathToFileURL(loaderPath).href);
		overrides = await import(pathToFileURL(overridesPath).href);
	});

	after(async () => {
		if (tempDir && existsSync(tempDir)) {
			await rm(tempDir, { recursive: true, force: true });
		}
	});

	it("parseTranslationRows handles string/object rows and aliases", () => {
		const parsed = translations.parseTranslationRows([
			"NIV,",
			"ESV,ESV,default",
			{ text: "NRSV", osis: "NRSV", system: "default" }
		]);
		assert.equal(parsed.texts.includes("NIV"), true);
		assert.equal(parsed.texts.includes("ESV"), true);
		assert.equal(parsed.aliases.esv.system, "default");
		assert.equal(parsed.aliases.esv.osis, "ESV");
		assert.equal(parsed.aliases.nrsv.osis, "NRSV");
	});

	it("expandBookNames expands before-affixed numbered books", () => {
		const expanded = books.expandBookNames({
			osis: [
				{ osis: "1John", before: "1" },
				{ osis: "2John", before: "2" }
			],
			texts: [{ text: "John" }]
		}, 0, "as_is");
		const names = expanded.flatMap((row) => row.texts.map((t) => t.text));
		assert.equal(names.includes("1 John"), true);
		assert.equal(names.includes("2 John"), true);
	});

	it("mergeBooks deduplicates text variants per grouped book", () => {
		const merged = books.mergeBooks({
			variables: {},
			options: {},
			books: [
				{ osis: "Gen", texts: ["Genesis", "Gen"] },
				{ osis: "Gen", texts: ["Genesis"] }
			]
		});
		const gen = merged.find((row) => row.osis === "Gen");
		assert.notEqual(gen, undefined);
		const texts = gen.texts.map((t) => t.text);
		assert.equal(texts.includes("Genesis"), true);
		assert.equal(texts.includes("Gen"), true);
		assert.equal(texts.filter((t) => t === "Genesis").length, 1);
	});

	it("buildVariablePattern supports regexp_after and plain text", () => {
		const pattern = regexps.buildVariablePattern([
			{ text: "cf", regexp_after: "(?!\\w)" },
			{ text: "compare" }
		]);
		const re = new RegExp(`^(?:${pattern})$`, "u");
		assert.equal(re.test("cf"), true);
		assert.equal(re.test("compare"), true);
		assert.equal(re.test("cfa"), false);
	});

	it("shares Unicode boundaries across adjacent literals without reordering alternatives", () => {
		const after = "(?![\\p{L}\\p{M}])";
		const pattern = regexps.buildVariablePatternsForRegexp([
			{ text: "see also", regexp_after: after },
			{ text: "see", regexp_after: after },
			{ regexp: "[&]+" },
			{ text: "chap", regexp_after: after },
			{ text: "cap", regexp_after: after }
		]);
		assert.equal(pattern.split(after).length - 1, 2);
		const re = new RegExp("^(?:" + pattern + ")", "u");
		assert.equal("see also 2".match(re)[0], "see also");
		assert.equal(re.test("seeλ"), false);
		assert.equal(re.test("chap\u0301"), false);
		assert.equal(re.test("capítulo"), false);
		assert.equal(re.test("&&"), true);
	});

	it("buildRecursive covers all input strings", () => {
		const values = ["Juan", "John", "Johannes"];
		const pattern = regexps.buildRecursive(values);
		const re = new RegExp(`^(?:${pattern})$`, "u");
		for (const value of values) {
			assert.equal(re.test(value), true);
		}
	});

	it("shares identical prefix groups and retains every group for an ambiguous prefix", () => {
		const index = new bookRegexps.BookPrefixIndex();
		const john = index.add(["1 John", "1 Jn", "1John"]);
		assert.equal(index.add(["1 jn", "1\tJohn"]), john);
		const other = index.add(["1 Jonah", "1 Jn"]);
		assert.equal(index.lookup["1JOH"], john);
		assert.equal(index.lookup["1JON"], other);
		assert.deepEqual(index.lookup["1JN"], [john, other]);
	});

	it("buildBookRegexps preserves numbered-before-base precedence", () => {
		const options = {
			before_book_allowed_characters: { regexp: "[^\\p{L}]" },
			after_book_allowed_characters: { regexp: "[\\d\\s\\.:,;\\x1e\\x1f&\\(\\)\\[\\]/\"'\\*=~\\-–—]" },
			before_every_book: { regexp: "" },
			after_every_book: { regexp: "" }
		};
		const entries = [
			{
				osis: "John",
				texts: [{ text: "John" }],
				hasBefore: false,
				groupKey: "",
				sourceId: 0
			},
			{
				osis: "1John",
				texts: [{ text: "1 John" }],
				hasBefore: true,
				groupKey: "",
				sourceId: 0
			}
		];
		const built = bookRegexps.buildBookRegexps(entries, options, "none", null, true);
		assert.equal(Array.isArray(built), true);
		assert.equal(built[0].osis.includes("1John"), true);
		assert.equal(built[1].osis.includes("John"), true);
	});

	it("selects the historical roster only for explicit combined presets", async () => {
		const dir = resolve(repoRoot, "data");
		for (const name of ["full", "ascii"]) {
			const parsed = await args.getLanguageArgs(dir, ["--cross", name]);
			assert.equal(parsed.profile, name);
			assert.equal(parsed.bookPrefixes, true);
			assert.equal(parsed.outputLang, name);
			assert.deepEqual(parsed.langs.slice(0, 3), ["eng", "spa", "deu"]);
			assert.equal(parsed.langs.length, 50);
			assert.ok(parsed.langs.includes("wal"));
			assert.ok(!parsed.langs.includes("tur"));
			assert.equal(parsed.conflicts, "first");
			assert.equal((await args.getLanguageArgs(dir, ["eng", "spa", "--out", name])).profile, undefined);
		}
	});

	it("getLanguageArgs defaults outputLang to first language when not cross", async () => {
		const originalArgv = process.argv.slice();
		try {
			process.argv = ["node", "script", "eng"];
			const parsed = await args.getLanguageArgs(resolve(repoRoot, "data"));
			assert.deepEqual(parsed.langs, ["eng"]);
			assert.equal(parsed.outputLang, "eng");
			assert.equal(parsed.cross, false);
			assert.equal(parsed.bookPrefixes, false);
			assert.equal(parsed.conflicts, "all");
		} finally {
			process.argv = originalArgv;
		}
	});

	it("builds a distinct output for an ordered ISO list", async () => {
		const dir = resolve(repoRoot, "data");
		const parsed = await args.getLanguageArgs(dir, ["spa,eng", "spa", "con"]);
		assert.deepEqual(parsed.langs, ["spa", "eng", "con"]);
		assert.equal(parsed.outputLang, "spa_eng_con");
		assert.equal(parsed.cross, true);
		assert.equal(parsed.bookPrefixes, true);
		assert.equal(parsed.conflicts, "all");
		const oldSyntax = await args.getLanguageArgs(dir, ["--cross", "eng", "spa", "--out", "english_spanish"]);
		assert.equal(oldSyntax.conflicts, "first");
		assert.equal(oldSyntax.bookPrefixes, true);
		for (const [mode, expected] of [["append", "first"], ["smart", "all"]]) {
			const legacy = await args.getLanguageArgs(dir, ["--cross", "eng", "spa", "--merge-mode", mode]);
			assert.equal(legacy.conflicts, expected);
		}
	});

	it("shortens generated names over 30 characters after deduplicating language codes", async () => {
		const dir = resolve(repoRoot, "data");
		const seven = ["eng", "spa", "fra", "deu", "ita", "por", "jpn"];
		assert.equal((await args.getLanguageArgs(dir, [...seven, "eng"])).outputLang, seven.join("_"));
		const eight = [...seven, "kor"];
		const { outputLang } = await args.getLanguageArgs(dir, eight);
		assert.match(outputLang, /^eng_8_[0-9a-f]{16}$/);
		assert.equal((await args.getLanguageArgs(dir, [eight.join(","), "spa"])).outputLang, outputLang);
		const reordered = [...seven.slice(0, 6), "kor", "jpn"];
		assert.notEqual((await args.getLanguageArgs(dir, reordered)).outputLang, outputLang);
	});

	it("preserves long explicit names without applying the automatic length limit", async () => {
		const dir = resolve(repoRoot, "data");
		const languages = ["eng", "spa", "fra", "deu", "ita", "por", "jpn", "kor"];
		for (const flag of ["--out", "-o"]) {
			for (const name of [languages.join("_"), "a".repeat(241)]) {
				assert.equal((await args.getLanguageArgs(dir, [...languages, flag, name])).outputLang, name);
			}
		}
	});

	it("rejects invalid codes, ambiguous flags and unsafe output paths", async () => {
		const dir = resolve(repoRoot, "data");
		for (const options of [
			["eng", "eng"], ["eng", "zzz"], ["en", "spa"], ["eng,,spa"], ["../data/eng"],
			["eng", "spa", "--out", "con_"], ["eng", "spa", "--out", "../eng"],
			["eng", "--book-prefixes", "--no-book-prefixes"],
			["eng", "spa", "--out"], ["eng", "spa", "--conflicts", "both"],
			["eng", "spa", "--merge-mode", "smart", "--conflicts", "first"]
		]) {
			await assert.rejects(args.getLanguageArgs(dir, options));
		}
	});

	it("getLanguageArgs enforces cross output length rule", async () => {
		const originalArgv = process.argv.slice();
		try {
			process.argv = ["node", "script", "--cross", "eng", "spa", "--out", "mix"];
			await assert.rejects(args.getLanguageArgs(resolve(repoRoot, "data")), { message: "Cross-language output code must not be 3 characters: mix" });
		} finally {
			process.argv = originalArgv;
		}
	});

	it("load_language_code loads mapped and unmapped language modules", async () => {
		const eng = await loader.load_language_code("eng");
		assert.equal(typeof eng.regexps, "function");
		const con = await loader.load_language_code("con");
		assert.equal(typeof con.regexps, "function");
		await assert.rejects(loader.load_language_code("en"));
		await assert.rejects(loader.load_language_code("ENG"));
		await assert.rejects(loader.load_language_code(" eng "));
	});

	it("applies language overrides on top of a language file", () => {
		const data = {
			books: [
				{ osis: "Gen", texts: ["Genesis"] },
				{ osis: "Ps151", texts: ["Wrong"] },
				{ osis: [{ osis: "1John", before: ["1"] }], texts: ["John"] }
			],
			options: { a: 1, b: 2 },
			tests: [{ text: "Genesis 1", osis: "Gen.1" }]
		};
		overrides.applyLanguageOverrides(data, {
			remove_books: ["Ps151"],
			books: [{ osis: "Gen", texts: ["Gn"] }],
			options: { b: 3 },
			variables: { first: ["1"] },
			tests: [{ text: "Gn 1", osis: "Gen.1" }]
		});
		assert.deepEqual(data.books, [
			{ osis: "Gen", texts: ["Genesis"] },
			{ osis: [{ osis: "1John", before: ["1"] }], texts: ["John"] },
			{ osis: "Gen", texts: ["Gn"] }
		]);
		assert.deepEqual(data.options, { a: 1, b: 3 });
		assert.deepEqual(data.variables, { first: ["1"] });
		assert.equal(data.tests.length, 2);
	});

	it("rejects language overrides that can't do what they say", () => {
		assert.throws(() => overrides.applyLanguageOverrides({ books: [] }, { book: [] }, "x.yaml"), /unknown key "book"/);
		assert.throws(() => overrides.applyLanguageOverrides({ books: [] }, { remove_books: ["Ps151"] }, "x.yaml"), /no entry to remove/);
		assert.throws(() => overrides.applyLanguageOverrides({ books: [] }, { books: {} }, "x.yaml"), /must be a list/);
		assert.doesNotThrow(() => overrides.applyLanguageOverrides({ books: [] }, null));
	});
});
