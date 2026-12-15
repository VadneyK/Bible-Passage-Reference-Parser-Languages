import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/anu.js";

describe("Localized book Gen (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (anu)", () => {
		assert.equal(p.parse("Wïlöölö 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Wï 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (anu)", () => {
		const samples = [
			"Wïlöölö 1:1",
			"Wï 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (anu)", () => {
		assert.equal(p.parse("Bwøth Wøk 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("B/Wøk 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (anu)", () => {
		const samples = [
			"Bwøth Wøk 1:1",
			"B/Wøk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (anu)", () => {
		assert.equal(p.parse("Ciik Kiper Dïlämme 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("C/K/D 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (anu)", () => {
		const samples = [
			"Ciik Kiper Dïlämme 1:1",
			"C/K/D 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (anu)", () => {
		assert.equal(p.parse("Kwään Jiy 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("K/Jiy 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (anu)", () => {
		const samples = [
			"Kwään Jiy 1:1",
			"K/Jiy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (anu)", () => {
		assert.equal(p.parse("Wëël Kïmmö 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("W/Kïm 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (anu)", () => {
		const samples = [
			"Wëël Kïmmö 1:1",
			"W/Kïm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (anu)", () => {
		assert.equal(p.parse("Mana Nyooth 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ma/Nyo 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (anu)", () => {
		const samples = [
			"Mana Nyooth 1:1",
			"Ma/Nyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (anu)", () => {
		assert.equal(p.parse("Tiet Ciik 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("T/Ciik 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (anu)", () => {
		const samples = [
			"Tiet Ciik 1:1",
			"T/Ciik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (anu)", () => {
		assert.equal(p.parse("Jøcua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jøc 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (anu)", () => {
		const samples = [
			"Jøcua 1:1",
			"Jøc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (anu)", () => {
		assert.equal(p.parse("Pïëmme 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Pïëm 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (anu)", () => {
		const samples = [
			"Pïëmme 1:1",
			"Pïëm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (anu)", () => {
		assert.equal(p.parse("Ruuth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (anu)", () => {
		const samples = [
			"Ruuth 1:1",
			"Ru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (anu)", () => {
		assert.equal(p.parse("Aydheea 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Aydh 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (anu)", () => {
		const samples = [
			"Aydheea 1:1",
			"Aydh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (anu)", () => {
		assert.equal(p.parse("1 Camiel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Camiel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Cam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (anu)", () => {
		const samples = [
			"1 Camiel 1:1",
			"1. Camiel 1:1",
			"1Cam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (anu)", () => {
		assert.equal(p.parse("2 Camiel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Camiel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Cam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (anu)", () => {
		const samples = [
			"2 Camiel 1:1",
			"2. Camiel 1:1",
			"2Cam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (anu)", () => {
		assert.equal(p.parse("1Nye 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Nyeye 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Nyeye 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (anu)", () => {
		const samples = [
			"1Nye 1:1",
			"1 Nyeye 1:1",
			"1. Nyeye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (anu)", () => {
		assert.equal(p.parse("2Nye 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Nyeye 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Nyeye 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (anu)", () => {
		const samples = [
			"2Nye 1:1",
			"2 Nyeye 1:1",
			"2. Nyeye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (anu)", () => {
		assert.equal(p.parse("1 Luup Nyeye 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Luup Nyeye 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1L/Nye 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (anu)", () => {
		const samples = [
			"1 Luup Nyeye 1:1",
			"1. Luup Nyeye 1:1",
			"1L/Nye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (anu)", () => {
		assert.equal(p.parse("2 Luup Nyeye 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Luup Nyeye 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2L/Nye 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (anu)", () => {
		const samples = [
			"2 Luup Nyeye 1:1",
			"2. Luup Nyeye 1:1",
			"2L/Nye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (anu)", () => {
		assert.equal(p.parse("Edhera 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Edhe 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (anu)", () => {
		const samples = [
			"Edhera 1:1",
			"Edhe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (anu)", () => {
		assert.equal(p.parse("Neemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neem 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (anu)", () => {
		const samples = [
			"Neemiya 1:1",
			"Neem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (anu)", () => {
		assert.equal(p.parse("Acther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Acth 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (anu)", () => {
		const samples = [
			"Acther 1:1",
			"Acth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (anu)", () => {
		assert.equal(p.parse("Jööp 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (anu)", () => {
		const samples = [
			"Jööp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (anu)", () => {
		assert.equal(p.parse("Dut Pwøc 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("D/Pwøc 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (anu)", () => {
		const samples = [
			"Dut Pwøc 1:1",
			"D/Pwøc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (anu)", () => {
		assert.equal(p.parse("Pwöc Leec Wïc 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("P/L/W 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (anu)", () => {
		const samples = [
			"Pwöc Leec Wïc 1:1",
			"P/L/W 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (anu)", () => {
		assert.equal(p.parse("Luup Dïpööy 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("L/Dïp 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (anu)", () => {
		const samples = [
			"Luup Dïpööy 1:1",
			"L/Dïp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (anu)", () => {
		assert.equal(p.parse("Obeec Dudi 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Obe/Du 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (anu)", () => {
		const samples = [
			"Obeec Dudi 1:1",
			"Obe/Du 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (anu)", () => {
		assert.equal(p.parse("Jeremaya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (anu)", () => {
		const samples = [
			"Jeremaya 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (anu)", () => {
		assert.equal(p.parse("Edhikiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Edhi 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (anu)", () => {
		const samples = [
			"Edhikiel 1:1",
			"Edhi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (anu)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (anu)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (anu)", () => {
		assert.equal(p.parse("Odheea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Odh 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (anu)", () => {
		const samples = [
			"Odheea 1:1",
			"Odh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (anu)", () => {
		assert.equal(p.parse("Jool 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (anu)", () => {
		const samples = [
			"Jool 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (anu)", () => {
		assert.equal(p.parse("Amøc 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (anu)", () => {
		const samples = [
			"Amøc 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (anu)", () => {
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (anu)", () => {
		const samples = [
			"Obadiya 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (anu)", () => {
		assert.equal(p.parse("Joona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (anu)", () => {
		const samples = [
			"Joona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (anu)", () => {
		assert.equal(p.parse("Mikiya 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (anu)", () => {
		const samples = [
			"Mikiya 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (anu)", () => {
		assert.equal(p.parse("Neeyam 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Neey 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (anu)", () => {
		const samples = [
			"Neeyam 1:1",
			"Neey 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (anu)", () => {
		assert.equal(p.parse("Abakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Aba 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (anu)", () => {
		const samples = [
			"Abakuk 1:1",
			"Aba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (anu)", () => {
		assert.equal(p.parse("Jepaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Jep 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (anu)", () => {
		const samples = [
			"Jepaniya 1:1",
			"Jep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (anu)", () => {
		assert.equal(p.parse("Agëë 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (anu)", () => {
		const samples = [
			"Agëë 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (anu)", () => {
		assert.equal(p.parse("Dhekaraya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Dhek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (anu)", () => {
		const samples = [
			"Dhekaraya 1:1",
			"Dhek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (anu)", () => {
		assert.equal(p.parse("Milkiya 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mil 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (anu)", () => {
		const samples = [
			"Milkiya 1:1",
			"Mil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (anu)", () => {
		assert.equal(p.parse("Mathiew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (anu)", () => {
		const samples = [
			"Mathiew 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (anu)", () => {
		assert.equal(p.parse("Maak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (anu)", () => {
		const samples = [
			"Maak 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (anu)", () => {
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (anu)", () => {
		const samples = [
			"Luk 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (anu)", () => {
		assert.equal(p.parse("1Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jøøn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jøøn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (anu)", () => {
		const samples = [
			"1Jn 1:1",
			"1 Jøøn 1:1",
			"1. Jøøn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (anu)", () => {
		assert.equal(p.parse("2Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jøøn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jøøn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (anu)", () => {
		const samples = [
			"2Jn 1:1",
			"2 Jøøn 1:1",
			"2. Jøøn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (anu)", () => {
		assert.equal(p.parse("3 Jøøn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (anu)", () => {
		const samples = [
			"3 Jøøn 1:1",
			"3Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (anu)", () => {
		assert.equal(p.parse("Jøøn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (anu)", () => {
		const samples = [
			"Jøøn 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (anu)", () => {
		assert.equal(p.parse("Moa Tïïc Nyïïatwieli 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("M/Tïïc 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (anu)", () => {
		const samples = [
			"Moa Tïïc Nyïïatwieli 1:1",
			"M/Tïïc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (anu)", () => {
		assert.equal(p.parse("Röm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (anu)", () => {
		const samples = [
			"Röm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (anu)", () => {
		assert.equal(p.parse("1 Körin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Körin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kör 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (anu)", () => {
		const samples = [
			"1 Körin 1:1",
			"1. Körin 1:1",
			"1Kör 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (anu)", () => {
		assert.equal(p.parse("2 Körin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Körin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kör 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (anu)", () => {
		const samples = [
			"2 Körin 1:1",
			"2. Körin 1:1",
			"2Kör 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (anu)", () => {
		assert.equal(p.parse("Köløcia 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Köl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (anu)", () => {
		const samples = [
			"Köløcia 1:1",
			"Köl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (anu)", () => {
		assert.equal(p.parse("Galeecia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (anu)", () => {
		const samples = [
			"Galeecia 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (anu)", () => {
		assert.equal(p.parse("Epeca 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (anu)", () => {
		const samples = [
			"Epeca 1:1",
			"Epe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (anu)", () => {
		assert.equal(p.parse("Pilipay 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pilip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (anu)", () => {
		const samples = [
			"Pilipay 1:1",
			"Pilip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (anu)", () => {
		assert.equal(p.parse("1 Thecalönika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thecalönika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thec 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (anu)", () => {
		const samples = [
			"1 Thecalönika 1:1",
			"1. Thecalönika 1:1",
			"1Thec 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (anu)", () => {
		assert.equal(p.parse("2 Thecalönika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thecalönika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thec 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (anu)", () => {
		const samples = [
			"2 Thecalönika 1:1",
			"2. Thecalönika 1:1",
			"2Thec 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (anu)", () => {
		assert.equal(p.parse("1 Timöthi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timöthi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (anu)", () => {
		const samples = [
			"1 Timöthi 1:1",
			"1. Timöthi 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (anu)", () => {
		assert.equal(p.parse("2 Timöthi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timöthi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (anu)", () => {
		const samples = [
			"2 Timöthi 1:1",
			"2. Timöthi 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (anu)", () => {
		assert.equal(p.parse("Tayta 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tay 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (anu)", () => {
		const samples = [
			"Tayta 1:1",
			"Tay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (anu)", () => {
		assert.equal(p.parse("Piliman 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (anu)", () => {
		const samples = [
			"Piliman 1:1",
			"Pilim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (anu)", () => {
		assert.equal(p.parse("Ibaru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Iba 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (anu)", () => {
		const samples = [
			"Ibaru 1:1",
			"Iba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (anu)", () => {
		assert.equal(p.parse("Jeemeth 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jeem 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (anu)", () => {
		const samples = [
			"Jeemeth 1:1",
			"Jeem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (anu)", () => {
		assert.equal(p.parse("1 Piter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (anu)", () => {
		const samples = [
			"1 Piter 1:1",
			"1. Piter 1:1",
			"1Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (anu)", () => {
		assert.equal(p.parse("2 Piter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (anu)", () => {
		const samples = [
			"2 Piter 1:1",
			"2. Piter 1:1",
			"2Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (anu)", () => {
		assert.equal(p.parse("Juut 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (anu)", () => {
		const samples = [
			"Juut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (anu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (anu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn - 3 Jøøn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn – 3 Jøøn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn — 3 Jøøn").osis(), "1John.1-3John.1");
	});
});
