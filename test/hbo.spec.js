import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hbo.js";

describe("Localized book Gen (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hbo)", () => {
		assert.equal(p.parse("בראשית 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ברא' 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hbo)", () => {
		const samples = [
			"בראשית 1:1",
			"ברא' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hbo)", () => {
		assert.equal(p.parse("שמות 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hbo)", () => {
		const samples = [
			"שמות 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hbo)", () => {
		assert.equal(p.parse("ויקרא 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ויק' 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hbo)", () => {
		const samples = [
			"ויקרא 1:1",
			"ויק' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hbo)", () => {
		assert.equal(p.parse("במדבר 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("במד' 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hbo)", () => {
		const samples = [
			"במדבר 1:1",
			"במד' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hbo)", () => {
		assert.equal(p.parse("איכה 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hbo)", () => {
		const samples = [
			"איכה 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hbo)", () => {
		assert.equal(p.parse("דברים 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("דבר' 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hbo)", () => {
		const samples = [
			"דברים 1:1",
			"דבר' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hbo)", () => {
		assert.equal(p.parse("יהושע 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hbo)", () => {
		const samples = [
			"יהושע 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hbo)", () => {
		assert.equal(p.parse("שופטים 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("שפטים 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("שפט' 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hbo)", () => {
		const samples = [
			"שופטים 1:1",
			"שפטים 1:1",
			"שפט' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hbo)", () => {
		assert.equal(p.parse("רות 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hbo)", () => {
		const samples = [
			"רות 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hbo)", () => {
		assert.equal(p.parse("ישעיה 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ישע' 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hbo)", () => {
		const samples = [
			"ישעיה 1:1",
			"ישע' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hbo)", () => {
		assert.equal(p.parse("שמואל א 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("שמ\"א 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hbo)", () => {
		const samples = [
			"שמואל א 1:1",
			"שמ\"א 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hbo)", () => {
		assert.equal(p.parse("שמואל ב 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("שמ\"ב 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hbo)", () => {
		const samples = [
			"שמואל ב 1:1",
			"שמ\"ב 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hbo)", () => {
		assert.equal(p.parse("מלכים א 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("מל\"א 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hbo)", () => {
		const samples = [
			"מלכים א 1:1",
			"מל\"א 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hbo)", () => {
		assert.equal(p.parse("מלכים ב 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("מל\"ב 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hbo)", () => {
		const samples = [
			"מלכים ב 1:1",
			"מל\"ב 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hbo)", () => {
		assert.equal(p.parse("דברי הימים א 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("דהי\"א 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hbo)", () => {
		const samples = [
			"דברי הימים א 1:1",
			"דהי\"א 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hbo)", () => {
		assert.equal(p.parse("דברי הימים ב 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("דהי\"ב 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hbo)", () => {
		const samples = [
			"דברי הימים ב 1:1",
			"דהי\"ב 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hbo)", () => {
		assert.equal(p.parse("עזרא 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hbo)", () => {
		const samples = [
			"עזרא 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hbo)", () => {
		assert.equal(p.parse("נחמיה 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("נחמ' 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hbo)", () => {
		const samples = [
			"נחמיה 1:1",
			"נחמ' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hbo)", () => {
		assert.equal(p.parse("אסתר 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hbo)", () => {
		const samples = [
			"אסתר 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hbo)", () => {
		assert.equal(p.parse("איוב 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hbo)", () => {
		const samples = [
			"איוב 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hbo)", () => {
		assert.equal(p.parse("תהלים 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("תהל' 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hbo)", () => {
		const samples = [
			"תהלים 1:1",
			"תהל' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hbo)", () => {
		assert.equal(p.parse("משלי 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hbo)", () => {
		const samples = [
			"משלי 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hbo)", () => {
		assert.equal(p.parse("קהלת 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hbo)", () => {
		const samples = [
			"קהלת 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hbo)", () => {
		assert.equal(p.parse("שיר השירים 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("שה\"ש 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hbo)", () => {
		const samples = [
			"שיר השירים 1:1",
			"שה\"ש 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hbo)", () => {
		assert.equal(p.parse("ירמיה 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ירמ' 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hbo)", () => {
		const samples = [
			"ירמיה 1:1",
			"ירמ' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hbo)", () => {
		assert.equal(p.parse("יחזקאל 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("יחז' 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hbo)", () => {
		const samples = [
			"יחזקאל 1:1",
			"יחז' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hbo)", () => {
		assert.equal(p.parse("דניאל 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("דנ' 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hbo)", () => {
		const samples = [
			"דניאל 1:1",
			"דנ' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hbo)", () => {
		assert.equal(p.parse("הושע 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hbo)", () => {
		const samples = [
			"הושע 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hbo)", () => {
		assert.equal(p.parse("יואל 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hbo)", () => {
		const samples = [
			"יואל 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hbo)", () => {
		assert.equal(p.parse("עמוס 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hbo)", () => {
		const samples = [
			"עמוס 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hbo)", () => {
		assert.equal(p.parse("עבדיה 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("עבד' 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hbo)", () => {
		const samples = [
			"עבדיה 1:1",
			"עבד' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hbo)", () => {
		assert.equal(p.parse("יונה 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hbo)", () => {
		const samples = [
			"יונה 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hbo)", () => {
		assert.equal(p.parse("מיכה 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hbo)", () => {
		const samples = [
			"מיכה 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hbo)", () => {
		assert.equal(p.parse("נחום 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hbo)", () => {
		const samples = [
			"נחום 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hbo)", () => {
		assert.equal(p.parse("חבקוק 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("חבק' 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hbo)", () => {
		const samples = [
			"חבקוק 1:1",
			"חבק' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hbo)", () => {
		assert.equal(p.parse("צפניה 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("צפנ' 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hbo)", () => {
		const samples = [
			"צפניה 1:1",
			"צפנ' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hbo)", () => {
		assert.equal(p.parse("חגי 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hbo)", () => {
		const samples = [
			"חגי 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hbo)", () => {
		assert.equal(p.parse("זכריה 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("זכר' 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hbo)", () => {
		const samples = [
			"זכריה 1:1",
			"זכר' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hbo)", () => {
		assert.equal(p.parse("מלאכי 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("מלא' 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hbo)", () => {
		const samples = [
			"מלאכי 1:1",
			"מלא' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Custom tests (hbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle custom tests", () => {
		assert.equal(p.parse("תהלים פרק 23").osis(), "Ps.23");
		assert.deepEqual(p.parse("תהלים פרק 23").osis_and_indices().map((found) => found.indices), [[0,12]]);
		assert.equal(p.parse("תהלים פרקים 22–23").osis(), "Ps.22-Ps.23");
		assert.deepEqual(p.parse("תהלים פרקים 22–23").osis_and_indices().map((found) => found.indices), [[0,17]]);
	});
});
