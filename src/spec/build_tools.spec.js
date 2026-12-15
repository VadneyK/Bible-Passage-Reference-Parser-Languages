import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { rm, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { execFile } from "node:child_process";
import { isDeepStrictEqual, promisify } from "node:util";
import { pathToFileURL } from "node:url";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";

const execFileAsync = promisify(execFile);
const repoRoot = resolve(".");
const buildLangPath = resolve(repoRoot, "bin", "build_lang.js");
const buildSpecPath = resolve(repoRoot, "bin", "build_spec.js");
const fuzzLangPath = resolve(repoRoot, "bin", "fuzz_lang.js");

function parserFor(langModule) {
	const p = new bcv_parser(langModule);
	p.set_options({
		book_alone_strategy: "ignore",
		book_sequence_strategy: "ignore",
		osis_compaction_strategy: "bc",
		captive_end_digits_strategy: "delete",
		testaments: "ona"
	});
	return p;
}

async function removeIfExists(path) {
	if (existsSync(path)) {
		await rm(path, { force: true });
	}
}

describe("Book name prefix index", () => {
	const id = `tmp_prefix_${Date.now().toString(36)}`;
	let buildNumber = 0;
	async function build(...args) {
		const name = id + "_" + ++buildNumber;
		const path = resolve(repoRoot, "lang", name + ".js");
		try {
			await execFileAsync("node", [buildLangPath, ...args, "--out", name]);
			return await import(pathToFileURL(path).href);
		} finally {
			await removeIfExists(path);
			await removeIfExists(resolve(repoRoot, "book_names", "all", name + ".yaml"));
			await removeIfExists(resolve(repoRoot, "dist", name + ".mjs"));
		}
	}

	it("opts a single language into lazy patterns with accented and unaccented spellings", async () => {
		const plain = await build("fra");
		const indexed = await build("fra", "--book-prefixes");
		const regular = new plain.regexps();
		const r = new indexed.regexps();
		const books = r.all_books;
		assert.equal(regular.book_candidates, undefined);
		assert.equal(regular.all_books.some(book => book.prefix_group !== undefined), false);
		assert.equal(books.some(book => "prefixes" in book), false);
		const isaiah = books.find(book => book.osis.includes("Isa") && r.book_candidates("Ésaïe").has(book.prefix_group));
		assert.equal(r.book_candidates("See Esaie 1:1").has(isaiah.prefix_group), true);
		assert.deepEqual(r.book_candidates(""), new Set());
		assert.notEqual(Object.getOwnPropertyDescriptor(isaiah, "regexp").get, undefined);
		assert.deepEqual(books.map(book => book.regexp), regular.all_books.map(book => book.regexp));
		const p = parserFor(indexed);
		for (const spelling of ["Ésaïe", "Esaie", "Ésaie", "Esaïe"]) {
			assert.equal(p.parse(spelling + " 1:1").osis(), "Isa.1.1");
		}
	});

	it("can omit prefixes without changing multilingual matching", async () => {
		const mod = await build("spa", "eng", "--no-book-prefixes");
		assert.equal(new mod.regexps().book_candidates, undefined);
		assert.equal(parserFor(mod).parse("Juan 3:16, John 3:18").osis(), "John.3.16,John.3.18");
	});
});

describe("Build tooling (cross first)", () => {
	const tempPrefix = `tmp_append_${Date.now().toString(36)}`;
	const langOut = resolve(repoRoot, "lang", `${tempPrefix}.js`);
	const namesOut = resolve(repoRoot, "book_names", "all", `${tempPrefix}.yaml`);
	const specOut = resolve(repoRoot, "test", `${tempPrefix}.spec.js`);
	let langModule = null;
	let p = null;

	before(async () => {
		await execFileAsync("node", [buildLangPath, "spa,deu,ita,eng", "--conflicts", "first", "--out", tempPrefix], {
			maxBuffer: 50 * 1024 * 1024
		});
		await execFileAsync("node", [buildSpecPath, tempPrefix], {
			maxBuffer: 50 * 1024 * 1024
		});
		langModule = await import(pathToFileURL(langOut).href);
		p = parserFor(langModule);
	});

	after(async () => {
		await removeIfExists(langOut);
		await removeIfExists(resolve(repoRoot, "dist", `${tempPrefix}.mjs`));
		await removeIfExists(namesOut);
		await removeIfExists(specOut);
	});

	it("writes language and names outputs", async () => {
		assert.equal(existsSync(langOut), true);
		assert.equal(existsSync(namesOut), true);
		assert.equal(existsSync(specOut), true);
	});

	it("includes both language ids in regex metadata", async () => {
		const r = new langModule.regexps();
		assert.equal(r.languages.includes("eng"), true);
		const groups = r.book_candidates("Juan 1:1");
		assert.equal(r.all_books.some(book => book.osis.includes("John") && groups.has(book.prefix_group)), true);
		assert.equal(r.languages.includes("spa"), true);
	});

	it("keeps only the first language's interpretations of a shared name", () => {
		assert.equal(p.parse("So 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("So 4:1").osis(), "");
		assert.equal(p.parse("Song 4:1").osis(), "Song.4.1");
		// Existing ambiguity within Spanish survives strict precedence.
		assert.deepEqual(p.parse("Jo 1:1").entities[0].passages[0].alternates.map(a => a.start.b), ["Job", "Josh", "Joel"]);
	});

	it("gives earlier languages priority for conflicting token meanings", () => {
		assert.equal(p.parse("John 3:16f").osis(), "John.3.16-John.3.17");
		assert.equal(p.parse("John 3:16ff").osis(), "John.3.16-John.3.36");
		assert.equal(p.parse("Juan 3:16 y siguientes").osis(), "John.3.16-John.3.36");
		assert.equal(p.parse("Giovanni 3:16ss").osis(), "John.3.16-John.3.36");
		for (const expected of [
			{ text: "f", kept: "deu:next", ignored: "eng:ff" },
			{ text: "SS", kept: "ita:ff", ignored: "eng:book" }
		]) {
			assert.ok(langModule.token_conflicts.some(row => isDeepStrictEqual(row, expected)), expected.text);
		}
	});

	it("parses English and Spanish forms", async () => {
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Juan 1:1").osis(), "John.1.1");
	});

	it("preserves numbered precedence for Johannine books", async () => {
		assert.equal(p.parse("1 John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});

	it("preserves numbered precedence for Samuel and Kings", async () => {
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("1 Kings 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("2 Kings 1:1").osis(), "2Kgs.1.1");
	});

	it("cross spec generation does not emit duplicate generic helper heading", async () => {
		const spec = await readFile(specOut, "utf8");
		assert.equal(spec.includes(`describe("Parser helpers (${tempPrefix})"`), false);
		assert.equal(spec.includes(`describe("Localized book Gen (${tempPrefix})"`), true);
	});
});

describe("Build tooling (cross smart)", () => {
	const tempPrefix = `tmp_smart_${Date.now().toString(36)}`;
	const langOut = resolve(repoRoot, "lang", `${tempPrefix}.js`);
	const namesOut = resolve(repoRoot, "book_names", "all", `${tempPrefix}.yaml`);
	let p = null;

	before(async () => {
		await execFileAsync("node", [buildLangPath, "--cross", "eng", "spa", "deu", "ita", "tur", "--merge-mode", "smart", "--out", tempPrefix], {
			maxBuffer: 50 * 1024 * 1024
		});
		const langModule = await import(pathToFileURL(langOut).href);
		p = parserFor(langModule);
	});

	after(async () => {
		await removeIfExists(langOut);
		await removeIfExists(resolve(repoRoot, "dist", `${tempPrefix}.mjs`));
		await removeIfExists(namesOut);
		await removeIfExists(resolve(repoRoot, "test", `${tempPrefix}.spec.js`));
	});

	it("writes output files", async () => {
		assert.equal(existsSync(langOut), true);
		assert.equal(existsSync(namesOut), true);
	});

	it("parses English and Spanish forms", async () => {
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Génesis 1:1").osis(), "Gen.1.1");
	});

	it("keeps alternatives in ISO order and preserves the order within each language", () => {
		assert.equal(p.parse("So 1:1").osis(), "Song.1.1");
		assert.deepEqual(p.entities[0].passages[0].alternates.map(a => a.start.b), ["Zeph"]);
		assert.deepEqual(p.parse("Jo 1:1").entities[0].passages[0].alternates.map(a => a.start.b), ["Jonah", "Job", "Josh", "Joel"]);
	});

	it("keeps numbered precedence in smart mode", async () => {
		assert.equal(p.parse("1 John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
});

describe("Standalone multilingual parser", () => {
	const id = `tmp_parser_${Date.now().toString(36)}`;
	const bundle = resolve(repoRoot, "dist", id + ".mjs");
	let parser;

	before(async () => {
		await execFileAsync("node", [buildLangPath, "spa", "eng", "jpn", "zho", "kor", "--out", id]);
		const mod = await import(pathToFileURL(bundle).href);
		assert.equal(mod.default, mod.bcv_parser);
		// Japanese already recognizes 章 as both a prefix and a suffix.
		assert.equal(mod.token_conflicts.some(row => row.text === "章"), false);
		parser = new mod.bcv_parser();
	});

	after(async () => {
		await removeIfExists(bundle);
		await removeIfExists(resolve(repoRoot, "lang", id + ".js"));
		await removeIfExists(resolve(repoRoot, "book_names", "all", id + ".yaml"));
	});

	it("uses the first valid reading and accepts multilingual input", () => {
		assert.deepEqual(parser.regexps.languages, ["spa", "eng", "jpn", "zho", "kor"]);
		assert.equal(parser.parse("So 1:1").osis(), "Zeph.1.1");
		assert.equal(parser.parse("So 4:1").osis(), "Song.4.1");
		assert.equal(parser.parse("Juan 3:16, John 3:18").osis(), "John.3.16,John.3.18");
		assert.equal(parser.parse("Juan capítulo 3 versículo 16").osis(), "John.3.16");
		assert.deepEqual(parser.parse("John 3:16 NIV").osis_and_translations(), [["John.3.16", "NIV"]]);
	});

	it("preserves secondary language boundaries, title marks and full-width separators", () => {
		const text = "《詩篇》23：1";
		assert.deepEqual(parser.parse(text).osis_and_indices(), [{ osis: "Ps.23.1", translations: [""], indices: [0, text.length] }]);
		assert.equal(parser.parse("见约翰福音3：16").osis(), "John.3.16");
		assert.equal(parser.parse("prefixJohn 3:16").osis(), "");
		assert.match("第23", parser.options.grammar.number_prefix);
		assert.match("제23", parser.options.grammar.number_prefix);
		assert.equal(parser.parse("시편 23편 1절").osis(), "Ps.23.1");
		assert.match("편", parser.options.grammar.psalm_suffix);
		assert.match("篇", parser.options.grammar.psalm_suffix);
	});
});

describe("Build tooling (spec generation)", () => {
	before(async () => {
		await execFileAsync("node", [buildLangPath, "eng"], { maxBuffer: 50 * 1024 * 1024 });
		await execFileAsync("node", [buildSpecPath, "eng"], { maxBuffer: 50 * 1024 * 1024 });
	});

	it("includes helper sections when language data supports them", async () => {
		const engSpec = await readFile(resolve(repoRoot, "test", "eng.spec.js"), "utf8");
		assert.equal(engSpec.includes('Parser helper should handle ranges (eng)'), true);
		assert.equal(engSpec.includes('Parser helper should handle chapters (eng)'), true);
		assert.equal(engSpec.includes('Parser helper should handle verses (eng)'), true);
		assert.equal(engSpec.includes('Parser helper should handle boundaries (eng)'), true);
	});

	it("does not emit duplicate helper describe headings", async () => {
		const engSpec = await readFile(resolve(repoRoot, "test", "eng.spec.js"), "utf8");
		const matches = engSpec.match(/describe\("Parser helper [^"]+"\)/g) ?? [];
		const unique = new Set(matches);
		assert.deepEqual(matches.length, unique.size);
	});

	it("keeps legacy localized-book blocks", async () => {
		const engSpec = await readFile(resolve(repoRoot, "test", "eng.spec.js"), "utf8");
		assert.equal(engSpec.includes('describe("Localized book Gen (eng)"'), true);
	});
});

describe("Build tooling (cli validation)", () => {
	it("rejects cross output code with length 3", async () => {
		let failed = false;
		try {
			await execFileAsync("node", [buildLangPath, "--cross", "eng", "spa", "--out", "xyz"]);
		} catch (error) {
			failed = true;
		}
		assert.equal(failed, true);
	});

	it("runs fuzz command with a fixed seed", async () => {
		await execFileAsync("node", [fuzzLangPath, "eng", "-n", "10", "-p", "5", "-s", "42"], {
			maxBuffer: 50 * 1024 * 1024
		});
	});
});

describe("Number markers in language modules", () => {
	for (const [code, prefix, psalm, chapter, verse] of [
		["kor", "제", "편", "장", "절"],
		["jpn", "第", "編", "章", "節"],
		["zho", "第", "篇", "章", "节"],
		["hak", "第", "篇", "章", "節"],
		["lzh", "第", "篇", "章", "節"],
		["nan", "第", "篇", "章", "節"]
	]) {
		it(`retains markers in ${code} candidates and at match ends`, async () => {
			const lang = await import(`../../lang/${code}.js`);
			const grammar = lang.grammar_options;
			const patterns = new lang.regexps();
			assert.match(prefix + "23", grammar.number_prefix);
			assert.match(chapter, grammar.chapter_suffix);
			assert.match(psalm, grammar.psalm_suffix);
			assert.match(verse, grammar.verse_suffix);
			assert.match("a" + verse, grammar.ab);
			assert.doesNotMatch("apple", grammar.ab);
			for (const tail of [
				prefix + "23" + psalm, "3" + chapter, "3" + chapter + "16" + verse,
				"16a" + verse, "16" + verse + " ff", "16" + verse + "ff."
			]) {
				const input = "\x1f0\x1f" + tail;
				assert.equal([...input.matchAll(patterns.escaped_passage)][0][1], input);
				assert.equal(input.split(patterns.match_end_split).at(-1), "");
			}
		});
	}
});
