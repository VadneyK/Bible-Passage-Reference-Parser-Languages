import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ydd.js";

describe("Localized book Gen (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ydd)", () => {
		assert.equal(p.parse("Bereshis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ברֵאשִית 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ydd)", () => {
		const samples = [
			"Bereshis 1:1",
			"ברֵאשִית 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ydd)", () => {
		assert.equal(p.parse("Shemot 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("שְמוֹת 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ydd)", () => {
		const samples = [
			"Shemot 1:1",
			"שְמוֹת 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ydd)", () => {
		assert.equal(p.parse("וַיִּקְרָא 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Vayikra 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ydd)", () => {
		const samples = [
			"וַיִּקְרָא 1:1",
			"Vayikra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ydd)", () => {
		assert.equal(p.parse("Bamidbar 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("במִדְבר 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ydd)", () => {
		const samples = [
			"Bamidbar 1:1",
			"במִדְבר 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ydd)", () => {
		assert.equal(p.parse("אֵיכָה 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ydd)", () => {
		const samples = [
			"אֵיכָה 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ydd)", () => {
		assert.equal(p.parse("di antplekung 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("די אנטפלעקונג 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ydd)", () => {
		const samples = [
			"di antplekung 1:1",
			"די אנטפלעקונג 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ydd)", () => {
		assert.equal(p.parse("דְבָֿרִים 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Devarim 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ydd)", () => {
		const samples = [
			"דְבָֿרִים 1:1",
			"Devarim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ydd)", () => {
		assert.equal(p.parse("יְהוֹשועַ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ydd)", () => {
		const samples = [
			"יְהוֹשועַ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ydd)", () => {
		assert.equal(p.parse("שוֹפֿטִים 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ydd)", () => {
		const samples = [
			"שוֹפֿטִים 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ydd)", () => {
		assert.equal(p.parse("רוּת 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ydd)", () => {
		const samples = [
			"רוּת 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ydd)", () => {
		assert.equal(p.parse("יְשַעְיָה 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ydd)", () => {
		const samples = [
			"יְשַעְיָה 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ydd)", () => {
		assert.equal(p.parse("שְמוּאֵל א 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ydd)", () => {
		const samples = [
			"שְמוּאֵל א 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ydd)", () => {
		assert.equal(p.parse("שְמוּאֵל ב 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ydd)", () => {
		const samples = [
			"שְמוּאֵל ב 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ydd)", () => {
		assert.equal(p.parse("מְלָכִים א 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ydd)", () => {
		const samples = [
			"מְלָכִים א 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ydd)", () => {
		assert.equal(p.parse("מְלָכִים ב 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ydd)", () => {
		const samples = [
			"מְלָכִים ב 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ydd)", () => {
		assert.equal(p.parse("דִבֿרֵי הַיָמִים א 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ydd)", () => {
		const samples = [
			"דִבֿרֵי הַיָמִים א 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ydd)", () => {
		assert.equal(p.parse("דִבֿרֵי הַיָמִים ב 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ydd)", () => {
		const samples = [
			"דִבֿרֵי הַיָמִים ב 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ydd)", () => {
		assert.equal(p.parse("עֶזְרָא 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ydd)", () => {
		const samples = [
			"עֶזְרָא 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ydd)", () => {
		assert.equal(p.parse("נְחֶמְיָה 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ydd)", () => {
		const samples = [
			"נְחֶמְיָה 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ydd)", () => {
		assert.equal(p.parse("אֶסתֵּר 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ydd)", () => {
		const samples = [
			"אֶסתֵּר 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ydd)", () => {
		assert.equal(p.parse("אִיובֿ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ydd)", () => {
		const samples = [
			"אִיובֿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ydd)", () => {
		assert.equal(p.parse("תְּהִלִּים 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ydd)", () => {
		const samples = [
			"תְּהִלִּים 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ydd)", () => {
		assert.equal(p.parse("מִשלֵי 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ydd)", () => {
		const samples = [
			"מִשלֵי 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ydd)", () => {
		assert.equal(p.parse("קהלת 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ydd)", () => {
		const samples = [
			"קהלת 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ydd)", () => {
		assert.equal(p.parse("שִיר הַשִירִים 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ydd)", () => {
		const samples = [
			"שִיר הַשִירִים 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ydd)", () => {
		assert.equal(p.parse("יִרְמְיָה 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ydd)", () => {
		const samples = [
			"יִרְמְיָה 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ydd)", () => {
		assert.equal(p.parse("יחֶזקֵאל 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ydd)", () => {
		const samples = [
			"יחֶזקֵאל 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ydd)", () => {
		assert.equal(p.parse("דָניאֵל 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ydd)", () => {
		const samples = [
			"דָניאֵל 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ydd)", () => {
		assert.equal(p.parse("הוֹשֵעַ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ydd)", () => {
		const samples = [
			"הוֹשֵעַ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ydd)", () => {
		assert.equal(p.parse("יוֹאֵל 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ydd)", () => {
		const samples = [
			"יוֹאֵל 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ydd)", () => {
		assert.equal(p.parse("עָמוֹס 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ydd)", () => {
		const samples = [
			"עָמוֹס 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ydd)", () => {
		assert.equal(p.parse("עוֹבֿדיָה 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ydd)", () => {
		const samples = [
			"עוֹבֿדיָה 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ydd)", () => {
		assert.equal(p.parse("יוֹנָה 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ydd)", () => {
		const samples = [
			"יוֹנָה 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ydd)", () => {
		assert.equal(p.parse("מִיכָה 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ydd)", () => {
		const samples = [
			"מִיכָה 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ydd)", () => {
		assert.equal(p.parse("נַחום 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ydd)", () => {
		const samples = [
			"נַחום 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ydd)", () => {
		assert.equal(p.parse("חֲבַֿקוּק 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ydd)", () => {
		const samples = [
			"חֲבַֿקוּק 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ydd)", () => {
		assert.equal(p.parse("צפַֿניָה 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ydd)", () => {
		const samples = [
			"צפַֿניָה 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ydd)", () => {
		assert.equal(p.parse("חַגַי 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ydd)", () => {
		const samples = [
			"חַגַי 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ydd)", () => {
		assert.equal(p.parse("זכַריָה 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ydd)", () => {
		const samples = [
			"זכַריָה 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ydd)", () => {
		assert.equal(p.parse("מַלאָכי 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ydd)", () => {
		const samples = [
			"מַלאָכי 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ydd)", () => {
		assert.equal(p.parse("Mattityahu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("מתתיהו 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ydd)", () => {
		const samples = [
			"Mattityahu 1:1",
			"מתתיהו 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ydd)", () => {
		assert.equal(p.parse("Markos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("מארקוס 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ydd)", () => {
		const samples = [
			"Markos 1:1",
			"מארקוס 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ydd)", () => {
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("לוקאס 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ydd)", () => {
		const samples = [
			"Lukas 1:1",
			"לוקאס 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ydd)", () => {
		assert.equal(p.parse("g Yochanan briv 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ג יוחנן בריוו 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ydd)", () => {
		const samples = [
			"g Yochanan briv 1:1",
			"ג יוחנן בריוו 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ydd)", () => {
		assert.equal(p.parse("a Yochanan briv 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("a יוחנן בריוו 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("a. Yochanan briv 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("a. יוחנן בריוו 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("א Yochanan briv 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("א יוחנן בריוו 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("א. Yochanan briv 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("א. יוחנן בריוו 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ydd)", () => {
		const samples = [
			"a Yochanan briv 1:1",
			"a יוחנן בריוו 1:1",
			"a. Yochanan briv 1:1",
			"a. יוחנן בריוו 1:1",
			"א Yochanan briv 1:1",
			"א יוחנן בריוו 1:1",
			"א. Yochanan briv 1:1",
			"א. יוחנן בריוו 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ydd)", () => {
		assert.equal(p.parse("b Yochanan briv 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("b יוחנן בריוו 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("b. Yochanan briv 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("b. יוחנן בריוו 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ב Yochanan briv 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ב יוחנן בריוו 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ב. Yochanan briv 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ב. יוחנן בריוו 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ydd)", () => {
		const samples = [
			"b Yochanan briv 1:1",
			"b יוחנן בריוו 1:1",
			"b. Yochanan briv 1:1",
			"b. יוחנן בריוו 1:1",
			"ב Yochanan briv 1:1",
			"ב יוחנן בריוו 1:1",
			"ב. Yochanan briv 1:1",
			"ב. יוחנן בריוו 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ydd)", () => {
		assert.equal(p.parse("Yochanan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("יוחנן 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ydd)", () => {
		const samples = [
			"Yochanan 1:1",
			"יוחנן 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ydd)", () => {
		assert.equal(p.parse("di shlichim geshichte 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("די שליחים געשיכטע 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ydd)", () => {
		const samples = [
			"di shlichim geshichte 1:1",
			"די שליחים געשיכטע 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ydd)", () => {
		assert.equal(p.parse("רוימער בריוו 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roymer briv 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roymer 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ydd)", () => {
		const samples = [
			"רוימער בריוו 1:1",
			"Roymer briv 1:1",
			"Roymer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ydd)", () => {
		assert.equal(p.parse("a קארינטער בריוו 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("a Korinter briv 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("a. קארינטער בריוו 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("a. Korinter briv 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("א קארינטער בריוו 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("א Korinter briv 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("א. קארינטער בריוו 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("א. Korinter briv 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ydd)", () => {
		const samples = [
			"a קארינטער בריוו 1:1",
			"a Korinter briv 1:1",
			"a. קארינטער בריוו 1:1",
			"a. Korinter briv 1:1",
			"א קארינטער בריוו 1:1",
			"א Korinter briv 1:1",
			"א. קארינטער בריוו 1:1",
			"א. Korinter briv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ydd)", () => {
		assert.equal(p.parse("b קארינטער בריוו 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("b Korinter briv 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("b. קארינטער בריוו 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("b. Korinter briv 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ב קארינטער בריוו 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ב Korinter briv 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ב. קארינטער בריוו 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ב. Korinter briv 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ydd)", () => {
		const samples = [
			"b קארינטער בריוו 1:1",
			"b Korinter briv 1:1",
			"b. קארינטער בריוו 1:1",
			"b. Korinter briv 1:1",
			"ב קארינטער בריוו 1:1",
			"ב Korinter briv 1:1",
			"ב. קארינטער בריוו 1:1",
			"ב. Korinter briv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ydd)", () => {
		assert.equal(p.parse("קאלאסער בריוו 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Koloser briv 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ydd)", () => {
		const samples = [
			"קאלאסער בריוו 1:1",
			"Koloser briv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ydd)", () => {
		assert.equal(p.parse("Galater 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("גאלאטער 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ydd)", () => {
		const samples = [
			"Galater 1:1",
			"גאלאטער 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ydd)", () => {
		assert.equal(p.parse("Efezer 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("עפעזער 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ydd)", () => {
		const samples = [
			"Efezer 1:1",
			"עפעזער 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ydd)", () => {
		assert.equal(p.parse("Filiper 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("פיליפער 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ydd)", () => {
		const samples = [
			"Filiper 1:1",
			"פיליפער 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ydd)", () => {
		assert.equal(p.parse("a טעסאלאניקער בריוו 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("a Tesaloniker briv 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("a. טעסאלאניקער בריוו 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("a. Tesaloniker briv 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("א טעסאלאניקער בריוו 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("א Tesaloniker briv 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("א. טעסאלאניקער בריוו 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("א. Tesaloniker briv 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ydd)", () => {
		const samples = [
			"a טעסאלאניקער בריוו 1:1",
			"a Tesaloniker briv 1:1",
			"a. טעסאלאניקער בריוו 1:1",
			"a. Tesaloniker briv 1:1",
			"א טעסאלאניקער בריוו 1:1",
			"א Tesaloniker briv 1:1",
			"א. טעסאלאניקער בריוו 1:1",
			"א. Tesaloniker briv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ydd)", () => {
		assert.equal(p.parse("b טעסאלאניקער בריוו 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("b Tesaloniker briv 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("b. טעסאלאניקער בריוו 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("b. Tesaloniker briv 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ב טעסאלאניקער בריוו 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ב Tesaloniker briv 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ב. טעסאלאניקער בריוו 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ב. Tesaloniker briv 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ydd)", () => {
		const samples = [
			"b טעסאלאניקער בריוו 1:1",
			"b Tesaloniker briv 1:1",
			"b. טעסאלאניקער בריוו 1:1",
			"b. Tesaloniker briv 1:1",
			"ב טעסאלאניקער בריוו 1:1",
			"ב Tesaloniker briv 1:1",
			"ב. טעסאלאניקער בריוו 1:1",
			"ב. Tesaloniker briv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ydd)", () => {
		assert.equal(p.parse("a Timotiyos briv 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("a טימאטעוס בריוו 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("a. Timotiyos briv 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("a. טימאטעוס בריוו 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("א Timotiyos briv 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("א טימאטעוס בריוו 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("א. Timotiyos briv 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("א. טימאטעוס בריוו 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ydd)", () => {
		const samples = [
			"a Timotiyos briv 1:1",
			"a טימאטעוס בריוו 1:1",
			"a. Timotiyos briv 1:1",
			"a. טימאטעוס בריוו 1:1",
			"א Timotiyos briv 1:1",
			"א טימאטעוס בריוו 1:1",
			"א. Timotiyos briv 1:1",
			"א. טימאטעוס בריוו 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ydd)", () => {
		assert.equal(p.parse("b Timotiyos briv 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("b טימאטעוס בריוו 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("b. Timotiyos briv 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("b. טימאטעוס בריוו 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ב Timotiyos briv 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ב טימאטעוס בריוו 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ב. Timotiyos briv 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ב. טימאטעוס בריוו 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ydd)", () => {
		const samples = [
			"b Timotiyos briv 1:1",
			"b טימאטעוס בריוו 1:1",
			"b. Timotiyos briv 1:1",
			"b. טימאטעוס בריוו 1:1",
			"ב Timotiyos briv 1:1",
			"ב טימאטעוס בריוו 1:1",
			"ב. Timotiyos briv 1:1",
			"ב. טימאטעוס בריוו 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ydd)", () => {
		assert.equal(p.parse("טיטוס בריוו 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus briv 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ydd)", () => {
		const samples = [
			"טיטוס בריוו 1:1",
			"Titus briv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ydd)", () => {
		assert.equal(p.parse("פילעמאן בריוו 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon briv 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ydd)", () => {
		const samples = [
			"פילעמאן בריוו 1:1",
			"Filemon briv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ydd)", () => {
		assert.equal(p.parse("briv tsu di Yidn 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("בריוו צו די יידן 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ydd)", () => {
		const samples = [
			"briv tsu di Yidn 1:1",
			"בריוו צו די יידן 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ydd)", () => {
		assert.equal(p.parse("Yaakovs briv 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("יעקבס בריוו 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ydd)", () => {
		const samples = [
			"Yaakovs briv 1:1",
			"יעקבס בריוו 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ydd)", () => {
		assert.equal(p.parse("a פעטרוס בריוו 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("a Petros briv 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("a. פעטרוס בריוו 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("a. Petros briv 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("א פעטרוס בריוו 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("א Petros briv 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("א. פעטרוס בריוו 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("א. Petros briv 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Kefa Alef 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ydd)", () => {
		const samples = [
			"a פעטרוס בריוו 1:1",
			"a Petros briv 1:1",
			"a. פעטרוס בריוו 1:1",
			"a. Petros briv 1:1",
			"א פעטרוס בריוו 1:1",
			"א Petros briv 1:1",
			"א. פעטרוס בריוו 1:1",
			"א. Petros briv 1:1",
			"Kefa Alef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ydd)", () => {
		assert.equal(p.parse("b פעטרוס בריוו 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("b Petros briv 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("b. פעטרוס בריוו 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("b. Petros briv 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ב פעטרוס בריוו 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ב Petros briv 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ב. פעטרוס בריוו 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ב. Petros briv 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ydd)", () => {
		const samples = [
			"b פעטרוס בריוו 1:1",
			"b Petros briv 1:1",
			"b. פעטרוס בריוו 1:1",
			"b. Petros briv 1:1",
			"ב פעטרוס בריוו 1:1",
			"ב Petros briv 1:1",
			"ב. פעטרוס בריוו 1:1",
			"ב. Petros briv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ydd)", () => {
		assert.equal(p.parse("Yehudes briv 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("יהודהס בריוו 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ydd)", () => {
		const samples = [
			"Yehudes briv 1:1",
			"יהודהס בריוו 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ydd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ydd)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("a Yochanan briv - g Yochanan briv").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("a Yochanan briv – g Yochanan briv").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("a Yochanan briv — g Yochanan briv").osis(), "1John.1-3John.1");
	});
});
