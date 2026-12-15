import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/fao.js";

describe("Localized book Gen (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (fao)", () => {
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (fao)", () => {
		const samples = [
			"Genesis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (fao)", () => {
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (fao)", () => {
		const samples = [
			"Exodus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (fao)", () => {
		assert.equal(p.parse("Triðja Mósebók 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mós 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (fao)", () => {
		const samples = [
			"Triðja Mósebók 1:1",
			"3 Mós 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (fao)", () => {
		assert.equal(p.parse("Fjórða Mósebók 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mós 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (fao)", () => {
		const samples = [
			"Fjórða Mósebók 1:1",
			"4 Mós 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (fao)", () => {
		assert.equal(p.parse("Harmljóðini 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Harmlj 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (fao)", () => {
		const samples = [
			"Harmljóðini 1:1",
			"Harmlj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (fao)", () => {
		assert.equal(p.parse("Jóhannesar opinbering 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Opb 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (fao)", () => {
		const samples = [
			"Jóhannesar opinbering 1:1",
			"Opb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (fao)", () => {
		assert.equal(p.parse("Fimta Mósebók 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mós 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (fao)", () => {
		const samples = [
			"Fimta Mósebók 1:1",
			"5 Mós 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (fao)", () => {
		assert.equal(p.parse("Jósvabók 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jós 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (fao)", () => {
		const samples = [
			"Jósvabók 1:1",
			"Jós 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (fao)", () => {
		assert.equal(p.parse("Dómarabókin 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Dóm 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (fao)", () => {
		const samples = [
			"Dómarabókin 1:1",
			"Dóm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (fao)", () => {
		assert.equal(p.parse("Rutarbók 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (fao)", () => {
		const samples = [
			"Rutarbók 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (fao)", () => {
		assert.equal(p.parse("Jesaja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jes 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (fao)", () => {
		const samples = [
			"Jesaja 1:1",
			"Jes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (fao)", () => {
		assert.equal(p.parse("1 Sámuelsbók 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sám 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sámuelsbók 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sám 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fyrra Sámuelsbók 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fyrra Sám 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fyrra. Sámuelsbók 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fyrra. Sám 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (fao)", () => {
		const samples = [
			"1 Sámuelsbók 1:1",
			"1 Sám 1:1",
			"1. Sámuelsbók 1:1",
			"1. Sám 1:1",
			"Fyrra Sámuelsbók 1:1",
			"Fyrra Sám 1:1",
			"Fyrra. Sámuelsbók 1:1",
			"Fyrra. Sám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (fao)", () => {
		assert.equal(p.parse("2 Sámuelsbók 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sám 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sámuelsbók 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sám 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Seinna Sámuelsbók 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Seinna Sám 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Seinna. Sámuelsbók 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Seinna. Sám 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (fao)", () => {
		const samples = [
			"2 Sámuelsbók 1:1",
			"2 Sám 1:1",
			"2. Sámuelsbók 1:1",
			"2. Sám 1:1",
			"Seinna Sámuelsbók 1:1",
			"Seinna Sám 1:1",
			"Seinna. Sámuelsbók 1:1",
			"Seinna. Sám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (fao)", () => {
		assert.equal(p.parse("1 Kongabók 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kong 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kongabók 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kong 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fyrra Kongabók 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fyrra Kong 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fyrra. Kongabók 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fyrra. Kong 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (fao)", () => {
		const samples = [
			"1 Kongabók 1:1",
			"1 Kong 1:1",
			"1. Kongabók 1:1",
			"1. Kong 1:1",
			"Fyrra Kongabók 1:1",
			"Fyrra Kong 1:1",
			"Fyrra. Kongabók 1:1",
			"Fyrra. Kong 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (fao)", () => {
		assert.equal(p.parse("2 Kongabók 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kong 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kongabók 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kong 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Seinna Kongabók 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Seinna Kong 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Seinna. Kongabók 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Seinna. Kong 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (fao)", () => {
		const samples = [
			"2 Kongabók 1:1",
			"2 Kong 1:1",
			"2. Kongabók 1:1",
			"2. Kong 1:1",
			"Seinna Kongabók 1:1",
			"Seinna Kong 1:1",
			"Seinna. Kongabók 1:1",
			"Seinna. Kong 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (fao)", () => {
		assert.equal(p.parse("1 Krýnikubók 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Krýn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Krýnikubók 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Krýn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fyrra Krýnikubók 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fyrra Krýn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fyrra. Krýnikubók 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fyrra. Krýn 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (fao)", () => {
		const samples = [
			"1 Krýnikubók 1:1",
			"1 Krýn 1:1",
			"1. Krýnikubók 1:1",
			"1. Krýn 1:1",
			"Fyrra Krýnikubók 1:1",
			"Fyrra Krýn 1:1",
			"Fyrra. Krýnikubók 1:1",
			"Fyrra. Krýn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (fao)", () => {
		assert.equal(p.parse("2 Krýnikubók 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Krýn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Krýnikubók 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Krýn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Seinna Krýnikubók 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Seinna Krýn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Seinna. Krýnikubók 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Seinna. Krýn 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (fao)", () => {
		const samples = [
			"2 Krýnikubók 1:1",
			"2 Krýn 1:1",
			"2. Krýnikubók 1:1",
			"2. Krýn 1:1",
			"Seinna Krýnikubók 1:1",
			"Seinna Krýn 1:1",
			"Seinna. Krýnikubók 1:1",
			"Seinna. Krýn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (fao)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (fao)", () => {
		const samples = [
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (fao)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (fao)", () => {
		const samples = [
			"Nehemia 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (fao)", () => {
		assert.equal(p.parse("Esterarbók 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (fao)", () => {
		const samples = [
			"Esterarbók 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (fao)", () => {
		assert.equal(p.parse("Jobsbók 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (fao)", () => {
		const samples = [
			"Jobsbók 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (fao)", () => {
		assert.equal(p.parse("Sálmarnir 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sl 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sálmur 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (fao)", () => {
		const samples = [
			"Sálmarnir 1:1",
			"Sl 1:1",
			"Sálmur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (fao)", () => {
		assert.equal(p.parse("Orðtøk Sálomons 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Orðt 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (fao)", () => {
		const samples = [
			"Orðtøk Sálomons 1:1",
			"Orðt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (fao)", () => {
		assert.equal(p.parse("Prædikarin 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Præd 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (fao)", () => {
		const samples = [
			"Prædikarin 1:1",
			"Præd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (fao)", () => {
		assert.equal(p.parse("Hásongurin 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hás 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (fao)", () => {
		const samples = [
			"Hásongurin 1:1",
			"Hás 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (fao)", () => {
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (fao)", () => {
		const samples = [
			"Jeremia 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (fao)", () => {
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (fao)", () => {
		const samples = [
			"Ezekiel 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (fao)", () => {
		assert.equal(p.parse("Dánjal 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dán 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (fao)", () => {
		const samples = [
			"Dánjal 1:1",
			"Dán 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (fao)", () => {
		assert.equal(p.parse("Hósea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hós 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (fao)", () => {
		const samples = [
			"Hósea 1:1",
			"Hós 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (fao)", () => {
		assert.equal(p.parse("Jóel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (fao)", () => {
		const samples = [
			"Jóel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (fao)", () => {
		assert.equal(p.parse("Ámos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ám 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (fao)", () => {
		const samples = [
			"Ámos 1:1",
			"Ám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (fao)", () => {
		assert.equal(p.parse("Óbadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Óbad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (fao)", () => {
		const samples = [
			"Óbadia 1:1",
			"Óbad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (fao)", () => {
		assert.equal(p.parse("Jónas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jón 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (fao)", () => {
		const samples = [
			"Jónas 1:1",
			"Jón 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (fao)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (fao)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (fao)", () => {
		assert.equal(p.parse("Náhum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Náh 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (fao)", () => {
		const samples = [
			"Náhum 1:1",
			"Náh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (fao)", () => {
		assert.equal(p.parse("Hábakkuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Háb 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (fao)", () => {
		const samples = [
			"Hábakkuk 1:1",
			"Háb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (fao)", () => {
		assert.equal(p.parse("Sefanja 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (fao)", () => {
		const samples = [
			"Sefanja 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (fao)", () => {
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagg 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (fao)", () => {
		const samples = [
			"Haggai 1:1",
			"Hagg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (fao)", () => {
		assert.equal(p.parse("Zakarja 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (fao)", () => {
		const samples = [
			"Zakarja 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (fao)", () => {
		assert.equal(p.parse("Málaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mál 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (fao)", () => {
		const samples = [
			"Málaki 1:1",
			"Mál 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (fao)", () => {
		assert.equal(p.parse("Evangeliið eftir Matteus 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mathæussa 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (fao)", () => {
		const samples = [
			"Evangeliið eftir Matteus 1:1",
			"Mathæussa 1:1",
			"Matt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (fao)", () => {
		assert.equal(p.parse("Evangeliið eftir Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (fao)", () => {
		const samples = [
			"Evangeliið eftir Markus 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (fao)", () => {
		assert.equal(p.parse("Evangeliið eftir Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (fao)", () => {
		const samples = [
			"Evangeliið eftir Lukas 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (fao)", () => {
		assert.equal(p.parse("1 John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Fyrra John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Fyrra. John 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (fao)", () => {
		const samples = [
			"1 John 1:1",
			"1. John 1:1",
			"Fyrra John 1:1",
			"Fyrra. John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (fao)", () => {
		assert.equal(p.parse("Annað bræv Jóhannesar 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jóh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jóh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Seinna Jóh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Seinna. Jóh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (fao)", () => {
		const samples = [
			"Annað bræv Jóhannesar 1:1",
			"2 Jóh 1:1",
			"2. Jóh 1:1",
			"Seinna Jóh 1:1",
			"Seinna. Jóh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (fao)", () => {
		assert.equal(p.parse("Triðja bræv Jóhannesar 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jóh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (fao)", () => {
		const samples = [
			"Triðja bræv Jóhannesar 1:1",
			"3 Jóh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (fao)", () => {
		assert.equal(p.parse("Evangeliið eftir Jóhannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jóhannesar Evangelium 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jóhannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jóh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (fao)", () => {
		const samples = [
			"Evangeliið eftir Jóhannes 1:1",
			"Jóhannesar Evangelium 1:1",
			"Jóhannes 1:1",
			"Jóh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (fao)", () => {
		assert.equal(p.parse("Ápostlasøgan 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Áps 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (fao)", () => {
		const samples = [
			"Ápostlasøgan 1:1",
			"Áps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (fao)", () => {
		assert.equal(p.parse("Bræv Paulusar ápostuls til Rómverja 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Róm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (fao)", () => {
		const samples = [
			"Bræv Paulusar ápostuls til Rómverja 1:1",
			"Róm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (fao)", () => {
		assert.equal(p.parse("1 Korintbrævið 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintbrævið 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fyrra Korintbrævið 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fyrra Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fyrra. Korintbrævið 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fyrra. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (fao)", () => {
		const samples = [
			"1 Korintbrævið 1:1",
			"1 Kor 1:1",
			"1. Korintbrævið 1:1",
			"1. Kor 1:1",
			"Fyrra Korintbrævið 1:1",
			"Fyrra Kor 1:1",
			"Fyrra. Korintbrævið 1:1",
			"Fyrra. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (fao)", () => {
		assert.equal(p.parse("2 Korintbrævið 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintbrævið 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Seinna Korintbrævið 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Seinna Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Seinna. Korintbrævið 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Seinna. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (fao)", () => {
		const samples = [
			"2 Korintbrævið 1:1",
			"2 Kor 1:1",
			"2. Korintbrævið 1:1",
			"2. Kor 1:1",
			"Seinna Korintbrævið 1:1",
			"Seinna Kor 1:1",
			"Seinna. Korintbrævið 1:1",
			"Seinna. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (fao)", () => {
		assert.equal(p.parse("Kolossubrævið 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (fao)", () => {
		const samples = [
			"Kolossubrævið 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (fao)", () => {
		assert.equal(p.parse("Galatabrævið 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (fao)", () => {
		const samples = [
			"Galatabrævið 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (fao)", () => {
		assert.equal(p.parse("Efesusbrævið 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (fao)", () => {
		const samples = [
			"Efesusbrævið 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (fao)", () => {
		assert.equal(p.parse("Filippibrævið 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (fao)", () => {
		const samples = [
			"Filippibrævið 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (fao)", () => {
		assert.equal(p.parse("1 Tessalónikubrævið 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalónikubrævið 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fyrra Tessalónikubrævið 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fyrra Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fyrra. Tessalónikubrævið 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fyrra. Tess 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (fao)", () => {
		const samples = [
			"1 Tessalónikubrævið 1:1",
			"1 Tess 1:1",
			"1. Tessalónikubrævið 1:1",
			"1. Tess 1:1",
			"Fyrra Tessalónikubrævið 1:1",
			"Fyrra Tess 1:1",
			"Fyrra. Tessalónikubrævið 1:1",
			"Fyrra. Tess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (fao)", () => {
		assert.equal(p.parse("2 Tessalónikubrævið 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalónikubrævið 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Seinna Tessalónikubrævið 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Seinna Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Seinna. Tessalónikubrævið 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Seinna. Tess 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (fao)", () => {
		const samples = [
			"2 Tessalónikubrævið 1:1",
			"2 Tess 1:1",
			"2. Tessalónikubrævið 1:1",
			"2. Tess 1:1",
			"Seinna Tessalónikubrævið 1:1",
			"Seinna Tess 1:1",
			"Seinna. Tessalónikubrævið 1:1",
			"Seinna. Tess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (fao)", () => {
		assert.equal(p.parse("1 Timoteusarbrævið 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteusarbrævið 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fyrra Timoteusarbrævið 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fyrra Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fyrra. Timoteusarbrævið 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fyrra. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (fao)", () => {
		const samples = [
			"1 Timoteusarbrævið 1:1",
			"1 Tim 1:1",
			"1. Timoteusarbrævið 1:1",
			"1. Tim 1:1",
			"Fyrra Timoteusarbrævið 1:1",
			"Fyrra Tim 1:1",
			"Fyrra. Timoteusarbrævið 1:1",
			"Fyrra. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (fao)", () => {
		assert.equal(p.parse("2 Timoteusarbrævið 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteusarbrævið 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Seinna Timoteusarbrævið 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Seinna Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Seinna. Timoteusarbrævið 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Seinna. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (fao)", () => {
		const samples = [
			"2 Timoteusarbrævið 1:1",
			"2 Tim 1:1",
			"2. Timoteusarbrævið 1:1",
			"2. Tim 1:1",
			"Seinna Timoteusarbrævið 1:1",
			"Seinna Tim 1:1",
			"Seinna. Timoteusarbrævið 1:1",
			"Seinna. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (fao)", () => {
		assert.equal(p.parse("Titusarbrævið 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (fao)", () => {
		const samples = [
			"Titusarbrævið 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (fao)", () => {
		assert.equal(p.parse("Filemonsbrævið 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (fao)", () => {
		const samples = [
			"Filemonsbrævið 1:1",
			"Filem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (fao)", () => {
		assert.equal(p.parse("Hebrearabrævið 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (fao)", () => {
		const samples = [
			"Hebrearabrævið 1:1",
			"Hebr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (fao)", () => {
		assert.equal(p.parse("Hitt almenna bræv Jákups 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ják 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (fao)", () => {
		const samples = [
			"Hitt almenna bræv Jákups 1:1",
			"Ják 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (fao)", () => {
		assert.equal(p.parse("1 Pæt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pæt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Fyrra Pæt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Fyrra. Pæt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Hitt fyrra almenna bræv Pæturs 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (fao)", () => {
		const samples = [
			"1 Pæt 1:1",
			"1. Pæt 1:1",
			"Fyrra Pæt 1:1",
			"Fyrra. Pæt 1:1",
			"Hitt fyrra almenna bræv Pæturs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (fao)", () => {
		assert.equal(p.parse("2 Pæt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pæt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Seinna Pæt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Seinna. Pæt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Hitt seinna almenna bræv Pæturs 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (fao)", () => {
		const samples = [
			"2 Pæt 1:1",
			"2. Pæt 1:1",
			"Seinna Pæt 1:1",
			"Seinna. Pæt 1:1",
			"Hitt seinna almenna bræv Pæturs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (fao)", () => {
		assert.equal(p.parse("Hitt almenna bræv Judasar 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (fao)", () => {
		const samples = [
			"Hitt almenna bræv Judasar 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (fao)", () => {
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
	});
});
describe("Parser helper should handle chapters (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (fao)", () => {
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle book ranges (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (fao)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John - Triðja bræv Jóhannesar").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John – Triðja bræv Jóhannesar").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John — Triðja bræv Jóhannesar").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (fao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (fao)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
