import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nka.js";

describe("Localized book Gen (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (nka)", () => {
		assert.equal(p.parse("Shitatiko 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Shit 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (nka)", () => {
		const samples = [
			"Shitatiko 1:1",
			"Shit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (nka)", () => {
		assert.equal(p.parse("Kututika 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kut 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (nka)", () => {
		const samples = [
			"Kututika 1:1",
			"Kut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (nka)", () => {
		assert.equal(p.parse("Balevi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Bal 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (nka)", () => {
		const samples = [
			"Balevi 1:1",
			"Bal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (nka)", () => {
		assert.equal(p.parse("Kulaba 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kul 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (nka)", () => {
		const samples = [
			"Kulaba 1:1",
			"Kul 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (nka)", () => {
		assert.equal(p.parse("Malila 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mali 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (nka)", () => {
		const samples = [
			"Malila 1:1",
			"Mali 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nka)", () => {
		assert.equal(p.parse("Kuholoka 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kuh 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nka)", () => {
		const samples = [
			"Kuholoka 1:1",
			"Kuh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (nka)", () => {
		assert.equal(p.parse("Ndayano 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Nday 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (nka)", () => {
		const samples = [
			"Ndayano 1:1",
			"Nday 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (nka)", () => {
		assert.equal(p.parse("Yoshuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yosh 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (nka)", () => {
		const samples = [
			"Yoshuwa 1:1",
			"Yosh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (nka)", () => {
		assert.equal(p.parse("Bakakuyata 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Bak 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (nka)", () => {
		const samples = [
			"Bakakuyata 1:1",
			"Bak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (nka)", () => {
		assert.equal(p.parse("Lute 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (nka)", () => {
		const samples = [
			"Lute 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (nka)", () => {
		assert.equal(p.parse("Ishaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isha 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (nka)", () => {
		const samples = [
			"Ishaya 1:1",
			"Isha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (nka)", () => {
		assert.equal(p.parse("1 Shamwele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Shamwele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sha 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (nka)", () => {
		const samples = [
			"1 Shamwele 1:1",
			"1. Shamwele 1:1",
			"1Sha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (nka)", () => {
		assert.equal(p.parse("2 Shamwele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Shamwele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sha 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (nka)", () => {
		const samples = [
			"2 Shamwele 1:1",
			"2. Shamwele 1:1",
			"2Sha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (nka)", () => {
		assert.equal(p.parse("1 Bamyene 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Bamyene 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Bamy 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (nka)", () => {
		const samples = [
			"1 Bamyene 1:1",
			"1. Bamyene 1:1",
			"1Bamy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (nka)", () => {
		assert.equal(p.parse("2 Bamyene 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Bamyene 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Bamy 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (nka)", () => {
		const samples = [
			"2 Bamyene 1:1",
			"2. Bamyene 1:1",
			"2Bamy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (nka)", () => {
		assert.equal(p.parse("1 Byambo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Byambo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Bya 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (nka)", () => {
		const samples = [
			"1 Byambo 1:1",
			"1. Byambo 1:1",
			"1Bya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (nka)", () => {
		assert.equal(p.parse("2 Byambo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Byambo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Bya 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (nka)", () => {
		const samples = [
			"2 Byambo 1:1",
			"2. Byambo 1:1",
			"2Bya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (nka)", () => {
		assert.equal(p.parse("Ezila 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezi 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (nka)", () => {
		const samples = [
			"Ezila 1:1",
			"Ezi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (nka)", () => {
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (nka)", () => {
		const samples = [
			"Nehemiya 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (nka)", () => {
		assert.equal(p.parse("Eshita 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Eshi 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (nka)", () => {
		const samples = [
			"Eshita 1:1",
			"Eshi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (nka)", () => {
		assert.equal(p.parse("Yobo 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (nka)", () => {
		const samples = [
			"Yobo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (nka)", () => {
		assert.equal(p.parse("Nyimbo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Nyi 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (nka)", () => {
		const samples = [
			"Nyimbo 1:1",
			"Nyi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (nka)", () => {
		assert.equal(p.parse("Zincimpi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Zinc 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (nka)", () => {
		const samples = [
			"Zincimpi 1:1",
			"Zinc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (nka)", () => {
		assert.equal(p.parse("Mukakushimikila 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Muka 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (nka)", () => {
		const samples = [
			"Mukakushimikila 1:1",
			"Muka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (nka)", () => {
		assert.equal(p.parse("Lwimbo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Lwi 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (nka)", () => {
		const samples = [
			"Lwimbo 1:1",
			"Lwi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (nka)", () => {
		assert.equal(p.parse("Yelemiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yel 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (nka)", () => {
		const samples = [
			"Yelemiya 1:1",
			"Yel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (nka)", () => {
		assert.equal(p.parse("Ezekiyele 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (nka)", () => {
		const samples = [
			"Ezekiyele 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (nka)", () => {
		assert.equal(p.parse("Ndanyele 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Ndan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (nka)", () => {
		const samples = [
			"Ndanyele 1:1",
			"Ndan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (nka)", () => {
		assert.equal(p.parse("Hoshiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosh 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (nka)", () => {
		const samples = [
			"Hoshiya 1:1",
			"Hosh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (nka)", () => {
		assert.equal(p.parse("Yowele 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yowe 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (nka)", () => {
		const samples = [
			"Yowele 1:1",
			"Yowe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (nka)", () => {
		assert.equal(p.parse("Amoshi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (nka)", () => {
		const samples = [
			"Amoshi 1:1",
			"Amos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (nka)", () => {
		assert.equal(p.parse("Ombandiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Omba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (nka)", () => {
		const samples = [
			"Ombandiya 1:1",
			"Omba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (nka)", () => {
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (nka)", () => {
		const samples = [
			"Yona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (nka)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (nka)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (nka)", () => {
		assert.equal(p.parse("Nahumi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (nka)", () => {
		const samples = [
			"Nahumi 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (nka)", () => {
		assert.equal(p.parse("Hambakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hamba 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (nka)", () => {
		const samples = [
			"Hambakuki 1:1",
			"Hamba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (nka)", () => {
		assert.equal(p.parse("Zefwaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefw 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (nka)", () => {
		const samples = [
			"Zefwaniya 1:1",
			"Zefw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (nka)", () => {
		assert.equal(p.parse("Hangayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hang 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (nka)", () => {
		const samples = [
			"Hangayi 1:1",
			"Hang 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (nka)", () => {
		assert.equal(p.parse("Zakaliya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (nka)", () => {
		const samples = [
			"Zakaliya 1:1",
			"Zaka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (nka)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (nka)", () => {
		const samples = [
			"Malaki 1:1",
			"Mala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nka)", () => {
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nka)", () => {
		const samples = [
			"Mateo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nka)", () => {
		assert.equal(p.parse("Mako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nka)", () => {
		const samples = [
			"Mako 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nka)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nka)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nka)", () => {
		assert.equal(p.parse("1Yowa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yowano 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yowa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yowano 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yowa 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nka)", () => {
		const samples = [
			"1Yowa 1:1",
			"1 Yowano 1:1",
			"1 Yowa 1:1",
			"1. Yowano 1:1",
			"1. Yowa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nka)", () => {
		assert.equal(p.parse("2Yowa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yowano 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yowa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yowano 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yowa 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nka)", () => {
		const samples = [
			"2Yowa 1:1",
			"2 Yowano 1:1",
			"2 Yowa 1:1",
			"2. Yowano 1:1",
			"2. Yowa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nka)", () => {
		assert.equal(p.parse("3 Yowano 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yowa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yowa 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nka)", () => {
		const samples = [
			"3 Yowano 1:1",
			"3 Yowa 1:1",
			"3Yowa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nka)", () => {
		assert.equal(p.parse("Yowano 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yowa 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nka)", () => {
		const samples = [
			"Yowano 1:1",
			"Yowa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nka)", () => {
		assert.equal(p.parse("Milimo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mil 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nka)", () => {
		const samples = [
			"Milimo 1:1",
			"Mil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nka)", () => {
		assert.equal(p.parse("Baloma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nka)", () => {
		const samples = [
			"Baloma 1:1",
			"Lom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nka)", () => {
		assert.equal(p.parse("1 Kolinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Koli 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koli 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Koli 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nka)", () => {
		const samples = [
			"1 Kolinte 1:1",
			"1 Koli 1:1",
			"1. Kolinte 1:1",
			"1. Koli 1:1",
			"1Koli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nka)", () => {
		assert.equal(p.parse("2 Kolinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Koli 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koli 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Koli 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nka)", () => {
		const samples = [
			"2 Kolinte 1:1",
			"2 Koli 1:1",
			"2. Kolinte 1:1",
			"2. Koli 1:1",
			"2Koli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nka)", () => {
		assert.equal(p.parse("Bakakoloshe 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Koloshe 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nka)", () => {
		const samples = [
			"Bakakoloshe 1:1",
			"Koloshe 1:1",
			"Kolo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nka)", () => {
		assert.equal(p.parse("Ngalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Nga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nka)", () => {
		const samples = [
			"Ngalatiya 1:1",
			"Nga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nka)", () => {
		assert.equal(p.parse("Bakaefweshe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efweshe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efwe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nka)", () => {
		const samples = [
			"Bakaefweshe 1:1",
			"Efweshe 1:1",
			"Efwe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nka)", () => {
		assert.equal(p.parse("Bakafwilipu 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fwilipu 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fwip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nka)", () => {
		const samples = [
			"Bakafwilipu 1:1",
			"Fwilipu 1:1",
			"Fwip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nka)", () => {
		assert.equal(p.parse("1 Bakateshalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Teshalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesh 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Bakateshalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Teshalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesh 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tesh 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nka)", () => {
		const samples = [
			"1 Bakateshalonika 1:1",
			"1 Teshalonika 1:1",
			"1 Tesh 1:1",
			"1. Bakateshalonika 1:1",
			"1. Teshalonika 1:1",
			"1. Tesh 1:1",
			"1Tesh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nka)", () => {
		assert.equal(p.parse("2 Bakateshalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Teshalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesh 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Bakateshalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Teshalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesh 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tesh 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nka)", () => {
		const samples = [
			"2 Bakateshalonika 1:1",
			"2 Teshalonika 1:1",
			"2 Tesh 1:1",
			"2. Bakateshalonika 1:1",
			"2. Teshalonika 1:1",
			"2. Tesh 1:1",
			"2Tesh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nka)", () => {
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nka)", () => {
		const samples = [
			"1 Timoteo 1:1",
			"1 Tim 1:1",
			"1. Timoteo 1:1",
			"1. Tim 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nka)", () => {
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nka)", () => {
		const samples = [
			"2 Timoteo 1:1",
			"2 Tim 1:1",
			"2. Timoteo 1:1",
			"2. Tim 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nka)", () => {
		assert.equal(p.parse("Taitashi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tai 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nka)", () => {
		const samples = [
			"Taitashi 1:1",
			"Tai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nka)", () => {
		assert.equal(p.parse("Fwilimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fwim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nka)", () => {
		const samples = [
			"Fwilimoni 1:1",
			"Fwim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nka)", () => {
		assert.equal(p.parse("Bahebelu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Bah 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nka)", () => {
		const samples = [
			"Bahebelu 1:1",
			"Bah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nka)", () => {
		assert.equal(p.parse("Yakoba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yako 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nka)", () => {
		const samples = [
			"Yakoba 1:1",
			"Yako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nka)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nka)", () => {
		const samples = [
			"1 Pita 1:1",
			"1. Pita 1:1",
			"1Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nka)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nka)", () => {
		const samples = [
			"2 Pita 1:1",
			"2. Pita 1:1",
			"2Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nka)", () => {
		assert.equal(p.parse("Yunda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yun 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nka)", () => {
		const samples = [
			"Yunda 1:1",
			"Yun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nka)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nka)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yowa - 3 Yowano").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yowa – 3 Yowano").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yowa — 3 Yowano").osis(), "1John.1-3John.1");
	});
});
