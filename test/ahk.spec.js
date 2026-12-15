import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ahk.js";

describe("Localized book Gen (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ahk)", () => {
		assert.equal(p.parse("Aˇ dahˬ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ahk)", () => {
		const samples = [
			"Aˇ dahˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ahk)", () => {
		assert.equal(p.parse("Doˆ-iˇ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ahk)", () => {
		const samples = [
			"Doˆ-iˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ahk)", () => {
		assert.equal(p.parse("Uˬ duˬ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ahk)", () => {
		const samples = [
			"Uˬ duˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ahk)", () => {
		assert.equal(p.parse("Bawˇtsahˬ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ahk)", () => {
		const samples = [
			"Bawˇtsahˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ahk)", () => {
		assert.equal(p.parse("Ngoeˇ dawˬ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ahk)", () => {
		const samples = [
			"Ngoeˇ dawˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ahk)", () => {
		assert.equal(p.parse("Pah meuˬ-eu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Panmaeq 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pm 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ahk)", () => {
		const samples = [
			"Pah meuˬ-eu 1:1",
			"Panmaeq 1:1",
			"Pm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ahk)", () => {
		assert.equal(p.parse("Dawˬmehˬ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ahk)", () => {
		const samples = [
			"Dawˬmehˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ahk)", () => {
		assert.equal(p.parse("Yawˇshuˆ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ahk)", () => {
		const samples = [
			"Yawˇshuˆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ahk)", () => {
		assert.equal(p.parse("Yaˇ kʼaˬ daˇ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ahk)", () => {
		const samples = [
			"Yaˇ kʼaˬ daˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ahk)", () => {
		assert.equal(p.parse("Luˇta 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ahk)", () => {
		const samples = [
			"Luˇta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ahk)", () => {
		assert.equal(p.parse("Iˇsaˬyaˇ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ahk)", () => {
		const samples = [
			"Iˇsaˬyaˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ahk)", () => {
		assert.equal(p.parse("1 Saˬmeuˬlaˆ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Saˬmeuˬlaˆ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ahk)", () => {
		const samples = [
			"1 Saˬmeuˬlaˆ 1:1",
			"1. Saˬmeuˬlaˆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ahk)", () => {
		assert.equal(p.parse("2 Saˬmeuˬlaˆ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Saˬmeuˬlaˆ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ahk)", () => {
		const samples = [
			"2 Saˬmeuˬlaˆ 1:1",
			"2. Saˬmeuˬlaˆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ahk)", () => {
		assert.equal(p.parse("1 Sahˬpaˬ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Sahˬpaˬ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ahk)", () => {
		const samples = [
			"1 Sahˬpaˬ 1:1",
			"1. Sahˬpaˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ahk)", () => {
		assert.equal(p.parse("2 Sahˬpaˬ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Sahˬpaˬ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ahk)", () => {
		const samples = [
			"2 Sahˬpaˬ 1:1",
			"2. Sahˬpaˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ahk)", () => {
		assert.equal(p.parse("1 Laˬsaˬbaˬ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Laˬsaˬbaˬ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ahk)", () => {
		const samples = [
			"1 Laˬsaˬbaˬ 1:1",
			"1. Laˬsaˬbaˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ahk)", () => {
		assert.equal(p.parse("2 Laˬsaˬbaˬ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Laˬsaˬbaˬ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ahk)", () => {
		const samples = [
			"2 Laˬsaˬbaˬ 1:1",
			"2. Laˬsaˬbaˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ahk)", () => {
		assert.equal(p.parse("Eˇzaˬlaˬ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ahk)", () => {
		const samples = [
			"Eˇzaˬlaˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ahk)", () => {
		assert.equal(p.parse("Neˬhaˬmiˇ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ahk)", () => {
		const samples = [
			"Neˬhaˬmiˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ahk)", () => {
		assert.equal(p.parse("Iˇsaˬtaˆ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ahk)", () => {
		const samples = [
			"Iˇsaˬtaˆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ahk)", () => {
		assert.equal(p.parse("Yawˇbaˆ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ahk)", () => {
		const samples = [
			"Yawˇbaˆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ahk)", () => {
		assert.equal(p.parse("Ja ceuˬ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Jaceuq 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Jc 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ahk)", () => {
		const samples = [
			"Ja ceuˬ 1:1",
			"Jaceuq 1:1",
			"Jc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ahk)", () => {
		assert.equal(p.parse("Dawˬ daˬ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Dawqdaq 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Dd 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ahk)", () => {
		const samples = [
			"Dawˬ daˬ 1:1",
			"Dawqdaq 1:1",
			"Dd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ahk)", () => {
		assert.equal(p.parse("Dawˬ tsoˆ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ahk)", () => {
		const samples = [
			"Dawˬ tsoˆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ahk)", () => {
		assert.equal(p.parse("Dawˬ caˇ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ahk)", () => {
		const samples = [
			"Dawˬ caˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ahk)", () => {
		assert.equal(p.parse("Yeˬlaˬmiˇ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ahk)", () => {
		const samples = [
			"Yeˬlaˬmiˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ahk)", () => {
		assert.equal(p.parse("Yeˬsaˬgeˬlaˇ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ahk)", () => {
		const samples = [
			"Yeˬsaˬgeˬlaˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ahk)", () => {
		assert.equal(p.parse("Daˬyeˬlaˇ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ahk)", () => {
		const samples = [
			"Daˬyeˬlaˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ahk)", () => {
		assert.equal(p.parse("Hawˇseˬ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ahk)", () => {
		const samples = [
			"Hawˇseˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ahk)", () => {
		assert.equal(p.parse("Yawˇlaˆ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ahk)", () => {
		const samples = [
			"Yawˇlaˆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ahk)", () => {
		assert.equal(p.parse("Aˬmoˆ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ahk)", () => {
		const samples = [
			"Aˬmoˆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ahk)", () => {
		assert.equal(p.parse("Aaˇbaˬdiˇ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ahk)", () => {
		const samples = [
			"Aaˇbaˬdiˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ahk)", () => {
		assert.equal(p.parse("Yawˇnaˆ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ahk)", () => {
		const samples = [
			"Yawˇnaˆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ahk)", () => {
		assert.equal(p.parse("Miˇkaˬ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ahk)", () => {
		const samples = [
			"Miˇkaˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ahk)", () => {
		assert.equal(p.parse("Naˬhmˬ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ahk)", () => {
		const samples = [
			"Naˬhmˬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ahk)", () => {
		assert.equal(p.parse("Haˬbaˬkuˆ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ahk)", () => {
		const samples = [
			"Haˬbaˬkuˆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ahk)", () => {
		assert.equal(p.parse("Zeˬpaˬniˇ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ahk)", () => {
		const samples = [
			"Zeˬpaˬniˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ahk)", () => {
		assert.equal(p.parse("Haˬgaiˇ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ahk)", () => {
		const samples = [
			"Haˬgaiˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ahk)", () => {
		assert.equal(p.parse("Zaˬkaˬliˇ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ahk)", () => {
		const samples = [
			"Zaˬkaˬliˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ahk)", () => {
		assert.equal(p.parse("Maˬlaˬkiˇ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ahk)", () => {
		const samples = [
			"Maˬlaˬkiˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ahk)", () => {
		assert.equal(p.parse("Maꞈtehˬ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maqtaeq 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ahk)", () => {
		const samples = [
			"Maꞈtehˬ 1:1",
			"Maqtaeq 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ahk)", () => {
		assert.equal(p.parse("Maˬkuˆ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maqkuv 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ahk)", () => {
		const samples = [
			"Maˬkuˆ 1:1",
			"Maqkuv 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ahk)", () => {
		assert.equal(p.parse("Luˇkaꞈ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lurkaf 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ahk)", () => {
		const samples = [
			"Luˇkaꞈ 1:1",
			"Lurkaf 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ahk)", () => {
		assert.equal(p.parse("1Yh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoˇhaˬ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yorhaq 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoˇhaˬ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yorhaq 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ahk)", () => {
		const samples = [
			"1Yh 1:1",
			"1 Yoˇhaˬ 1:1",
			"1 Yorhaq 1:1",
			"1. Yoˇhaˬ 1:1",
			"1. Yorhaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ahk)", () => {
		assert.equal(p.parse("2Yh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoˇhaˬ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yorhaq 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoˇhaˬ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yorhaq 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ahk)", () => {
		const samples = [
			"2Yh 1:1",
			"2 Yoˇhaˬ 1:1",
			"2 Yorhaq 1:1",
			"2. Yoˇhaˬ 1:1",
			"2. Yorhaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ahk)", () => {
		assert.equal(p.parse("3 Yoˇhaˬ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yorhaq 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ahk)", () => {
		const samples = [
			"3 Yoˇhaˬ 1:1",
			"3 Yorhaq 1:1",
			"3Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ahk)", () => {
		assert.equal(p.parse("Yoˇhaˬ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yorhaq 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ahk)", () => {
		const samples = [
			"Yoˇhaˬ 1:1",
			"Yorhaq 1:1",
			"Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ahk)", () => {
		assert.equal(p.parse("Ghaqkhaer 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gʼaˬkʼehˇ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ghkh 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ahk)", () => {
		const samples = [
			"Ghaqkhaer 1:1",
			"Gʼaˬkʼehˇ 1:1",
			"Ghkh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ahk)", () => {
		assert.equal(p.parse("Loˇmaˆ sahˬ boꞈ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lormav 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ahk)", () => {
		const samples = [
			"Loˇmaˆ sahˬ boꞈ 1:1",
			"Lormav 1:1",
			"Lm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ahk)", () => {
		assert.equal(p.parse("1 Gawˇliˬtu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Gawrliqtu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Gawˇliˬtu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Gawrliqtu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Glt 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ahk)", () => {
		const samples = [
			"1 Gawˇliˬtu 1:1",
			"1 Gawrliqtu 1:1",
			"1. Gawˇliˬtu 1:1",
			"1. Gawrliqtu 1:1",
			"1Glt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ahk)", () => {
		assert.equal(p.parse("2 Gawˇliˬtu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Gawrliqtu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Gawˇliˬtu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Gawrliqtu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Glt 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ahk)", () => {
		const samples = [
			"2 Gawˇliˬtu 1:1",
			"2 Gawrliqtu 1:1",
			"2. Gawˇliˬtu 1:1",
			"2. Gawrliqtu 1:1",
			"2Glt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ahk)", () => {
		assert.equal(p.parse("Gawˇlawˇsehˇ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Gawrlawrsaer 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Gls 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ahk)", () => {
		const samples = [
			"Gawˇlawˇsehˇ 1:1",
			"Gawrlawrsaer 1:1",
			"Gls 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ahk)", () => {
		assert.equal(p.parse("Gaˬlaˬtiˆ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gaqlaqtiv 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Glt 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ahk)", () => {
		const samples = [
			"Gaˬlaˬtiˆ 1:1",
			"Gaqlaqtiv 1:1",
			"Glt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ahk)", () => {
		assert.equal(p.parse("Eˇpeˇsu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Erpersu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eps 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ahk)", () => {
		const samples = [
			"Eˇpeˇsu 1:1",
			"Erpersu 1:1",
			"Eps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ahk)", () => {
		assert.equal(p.parse("Piˇliˇpiˆ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pirlirpiv 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Plp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ahk)", () => {
		const samples = [
			"Piˇliˇpiˆ 1:1",
			"Pirlirpiv 1:1",
			"Plp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ahk)", () => {
		assert.equal(p.parse("1 Teˇsaˬloˇni 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tersaqlorni 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Teˇsaˬloˇni 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tersaqlorni 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tsln 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ahk)", () => {
		const samples = [
			"1 Teˇsaˬloˇni 1:1",
			"1 Tersaqlorni 1:1",
			"1. Teˇsaˬloˇni 1:1",
			"1. Tersaqlorni 1:1",
			"1Tsln 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ahk)", () => {
		assert.equal(p.parse("2 Teˇsaˬloˇni 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tersaqlorni 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Teˇsaˬloˇni 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tersaqlorni 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tsln 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ahk)", () => {
		const samples = [
			"2 Teˇsaˬloˇni 1:1",
			"2 Tersaqlorni 1:1",
			"2. Teˇsaˬloˇni 1:1",
			"2. Tersaqlorni 1:1",
			"2Tsln 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ahk)", () => {
		assert.equal(p.parse("1 Tiˆmoˇseˬ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tivmorseq 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tiˆmoˇseˬ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tivmorseq 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tms 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ahk)", () => {
		const samples = [
			"1 Tiˆmoˇseˬ 1:1",
			"1 Tivmorseq 1:1",
			"1. Tiˆmoˇseˬ 1:1",
			"1. Tivmorseq 1:1",
			"1Tms 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ahk)", () => {
		assert.equal(p.parse("2 Tiˆmoˇseˬ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tivmorseq 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tiˆmoˇseˬ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tivmorseq 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tms 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ahk)", () => {
		const samples = [
			"2 Tiˆmoˇseˬ 1:1",
			"2 Tivmorseq 1:1",
			"2. Tiˆmoˇseˬ 1:1",
			"2. Tivmorseq 1:1",
			"2Tms 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ahk)", () => {
		assert.equal(p.parse("Tiˇtuˆ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tirtuv 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tt 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ahk)", () => {
		const samples = [
			"Tiˇtuˆ 1:1",
			"Tirtuv 1:1",
			"Tt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ahk)", () => {
		assert.equal(p.parse("Piˇleˇmoˬ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pirlermoq 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Plm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ahk)", () => {
		const samples = [
			"Piˇleˇmoˬ 1:1",
			"Pirlermoq 1:1",
			"Plm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ahk)", () => {
		assert.equal(p.parse("HeˬByehˇ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heqbyaer 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hby 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ahk)", () => {
		const samples = [
			"HeˬByehˇ 1:1",
			"Heqbyaer 1:1",
			"Hby 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ahk)", () => {
		assert.equal(p.parse("Yaˬkoˆ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaqkov 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ahk)", () => {
		const samples = [
			"Yaˬkoˆ 1:1",
			"Yaqkov 1:1",
			"Yk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ahk)", () => {
		assert.equal(p.parse("1 Beˬtuˆluˆ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Beqtuvluv 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Beˬtuˆluˆ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Beqtuvluv 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Btl 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ahk)", () => {
		const samples = [
			"1 Beˬtuˆluˆ 1:1",
			"1 Beqtuvluv 1:1",
			"1. Beˬtuˆluˆ 1:1",
			"1. Beqtuvluv 1:1",
			"1Btl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ahk)", () => {
		assert.equal(p.parse("2 Beˬtuˆluˆ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Beqtuvluv 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Beˬtuˆluˆ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Beqtuvluv 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Btl 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ahk)", () => {
		const samples = [
			"2 Beˬtuˆluˆ 1:1",
			"2 Beqtuvluv 1:1",
			"2. Beˬtuˆluˆ 1:1",
			"2. Beqtuvluv 1:1",
			"2Btl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ahk)", () => {
		assert.equal(p.parse("Yuˇdaˆ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yurdav 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ahk)", () => {
		const samples = [
			"Yuˇdaˆ 1:1",
			"Yurdav 1:1",
			"Yd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ahk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ahk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yh - 3 Yoˇhaˬ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yh – 3 Yoˇhaˬ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yh — 3 Yoˇhaˬ").osis(), "1John.1-3John.1");
	});
});
