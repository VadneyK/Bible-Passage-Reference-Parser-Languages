import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/caq.js";

describe("Localized book Gen (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (caq)", () => {
		assert.equal(p.parse("Ranehlö 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ran 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (caq)", () => {
		const samples = [
			"Ranehlö 1:1",
			"Ran 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (caq)", () => {
		assert.equal(p.parse("Maneutnyi 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Man 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (caq)", () => {
		const samples = [
			"Maneutnyi 1:1",
			"Man 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (caq)", () => {
		assert.equal(p.parse("La-en Lēvī 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lēvi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (caq)", () => {
		const samples = [
			"La-en Lēvī 1:1",
			"Lēvi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (caq)", () => {
		assert.equal(p.parse("Kinṙeūkö 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (caq)", () => {
		const samples = [
			"Kinṙeūkö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (caq)", () => {
		assert.equal(p.parse("Inrāmore 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Inrāmöre 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (caq)", () => {
		const samples = [
			"Inrāmore 1:1",
			"Inrāmöre 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (caq)", () => {
		assert.equal(p.parse("Inmeukhömat 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (caq)", () => {
		const samples = [
			"Inmeukhömat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (caq)", () => {
		assert.equal(p.parse("I. Chöngö 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Invan 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (caq)", () => {
		const samples = [
			"I. Chöngö 1:1",
			"Invan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (caq)", () => {
		assert.equal(p.parse("Yôsuā 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yôs 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (caq)", () => {
		const samples = [
			"Yôsuā 1:1",
			"Yôs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (caq)", () => {
		assert.equal(p.parse("Kamhôka 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Kam 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (caq)", () => {
		const samples = [
			"Kamhôka 1:1",
			"Kam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (caq)", () => {
		assert.equal(p.parse("Rūt 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (caq)", () => {
		const samples = [
			"Rūt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (caq)", () => {
		assert.equal(p.parse("Isayā 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (caq)", () => {
		const samples = [
			"Isayā 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (caq)", () => {
		assert.equal(p.parse("1 Samuĕl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuĕl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (caq)", () => {
		const samples = [
			"1 Samuĕl 1:1",
			"1 Sam 1:1",
			"1. Samuĕl 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (caq)", () => {
		assert.equal(p.parse("2 Samuĕl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuĕl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (caq)", () => {
		const samples = [
			"2 Samuĕl 1:1",
			"2 Sam 1:1",
			"2. Samuĕl 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (caq)", () => {
		assert.equal(p.parse("1 Rācha 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Rāch 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Rācha 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Rāch 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (caq)", () => {
		const samples = [
			"1 Rācha 1:1",
			"1 Rāch 1:1",
			"1. Rācha 1:1",
			"1. Rāch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (caq)", () => {
		assert.equal(p.parse("2 Rācha 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Rāch 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Rācha 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Rāch 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (caq)", () => {
		const samples = [
			"2 Rācha 1:1",
			"2 Rāch 1:1",
			"2. Rācha 1:1",
			"2. Rāch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (caq)", () => {
		assert.equal(p.parse("1 Kinṙötngö 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kinṙöt 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kinṙötngö 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kinṙöt 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (caq)", () => {
		const samples = [
			"1 Kinṙötngö 1:1",
			"1 Kinṙöt 1:1",
			"1. Kinṙötngö 1:1",
			"1. Kinṙöt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (caq)", () => {
		assert.equal(p.parse("2 Kinṙötngö 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kinṙöt 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kinṙötngö 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kinṙöt 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (caq)", () => {
		const samples = [
			"2 Kinṙötngö 1:1",
			"2 Kinṙöt 1:1",
			"2. Kinṙötngö 1:1",
			"2. Kinṙöt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (caq)", () => {
		assert.equal(p.parse("Esrā 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (caq)", () => {
		const samples = [
			"Esrā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (caq)", () => {
		assert.equal(p.parse("Nahimiā 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (caq)", () => {
		const samples = [
			"Nahimiā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (caq)", () => {
		assert.equal(p.parse("Estor 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Estör 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (caq)", () => {
		const samples = [
			"Estor 1:1",
			"Estör 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (caq)", () => {
		assert.equal(p.parse("Yōp 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (caq)", () => {
		const samples = [
			"Yōp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (caq)", () => {
		assert.equal(p.parse("Salmai 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sal 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (caq)", () => {
		const samples = [
			"Salmai 1:1",
			"Sal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (caq)", () => {
		assert.equal(p.parse("Inchok-Oro 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Inchōḵ-oṙô 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (caq)", () => {
		const samples = [
			"Inchok-Oro 1:1",
			"Inchōḵ-oṙô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (caq)", () => {
		assert.equal(p.parse("Mumkahten 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (caq)", () => {
		const samples = [
			"Mumkahten 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (caq)", () => {
		assert.equal(p.parse("Sòlòmön 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (caq)", () => {
		const samples = [
			"Sòlòmön 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (caq)", () => {
		assert.equal(p.parse("Yerimiā 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (caq)", () => {
		const samples = [
			"Yerimiā 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (caq)", () => {
		assert.equal(p.parse("Isikī-ĕl 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Isi 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (caq)", () => {
		const samples = [
			"Isikī-ĕl 1:1",
			"Isi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (caq)", () => {
		assert.equal(p.parse("Tani-El 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Tanī-ĕl 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (caq)", () => {
		const samples = [
			"Tani-El 1:1",
			"Tanī-ĕl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (caq)", () => {
		assert.equal(p.parse("Hosi 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hōsī 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (caq)", () => {
		const samples = [
			"Hosi 1:1",
			"Hōsī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (caq)", () => {
		assert.equal(p.parse("Yō-El 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yō-ĕl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (caq)", () => {
		const samples = [
			"Yō-El 1:1",
			"Yō-ĕl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (caq)", () => {
		assert.equal(p.parse("Amōs 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (caq)", () => {
		const samples = [
			"Amōs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (caq)", () => {
		assert.equal(p.parse("Opetiā 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Opētiā 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (caq)", () => {
		const samples = [
			"Opetiā 1:1",
			"Opētiā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (caq)", () => {
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yôna 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (caq)", () => {
		const samples = [
			"Yona 1:1",
			"Yôna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (caq)", () => {
		assert.equal(p.parse("Maika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Maik 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (caq)", () => {
		const samples = [
			"Maika 1:1",
			"Maik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (caq)", () => {
		assert.equal(p.parse("Nahom 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (caq)", () => {
		const samples = [
			"Nahom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (caq)", () => {
		assert.equal(p.parse("Hapakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hapakūk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (caq)", () => {
		const samples = [
			"Hapakuk 1:1",
			"Hapakūk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (caq)", () => {
		assert.equal(p.parse("Sefainia 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefainiā 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (caq)", () => {
		const samples = [
			"Sefainia 1:1",
			"Sefainiā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (caq)", () => {
		assert.equal(p.parse("Hakai 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (caq)", () => {
		const samples = [
			"Hakai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (caq)", () => {
		assert.equal(p.parse("Sakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sakariā 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (caq)", () => {
		const samples = [
			"Sakaria 1:1",
			"Sakariā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (caq)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (caq)", () => {
		const samples = [
			"Malaki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (caq)", () => {
		assert.equal(p.parse("T. Mëtiv 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (caq)", () => {
		const samples = [
			"T. Mëtiv 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (caq)", () => {
		assert.equal(p.parse("T. Mākös 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (caq)", () => {
		const samples = [
			"T. Mākös 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (caq)", () => {
		assert.equal(p.parse("T. Lūkös 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (caq)", () => {
		const samples = [
			"T. Lūkös 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (caq)", () => {
		assert.equal(p.parse("T. Yôhan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (caq)", () => {
		const samples = [
			"T. Yôhan 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (caq)", () => {
		assert.equal(p.parse("1 Yôhan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yôhan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (caq)", () => {
		const samples = [
			"1 Yôhan 1:1",
			"1. Yôhan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (caq)", () => {
		assert.equal(p.parse("2 Yôhan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yôhan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (caq)", () => {
		const samples = [
			"2 Yôhan 1:1",
			"2. Yôhan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (caq)", () => {
		assert.equal(p.parse("3 Yôhan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yôhan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (caq)", () => {
		const samples = [
			"3 Yôhan 1:1",
			"3. Yôhan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (caq)", () => {
		assert.equal(p.parse("Inlahen 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Act 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (caq)", () => {
		const samples = [
			"Inlahen 1:1",
			"Act 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (caq)", () => {
		assert.equal(p.parse("Rōma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (caq)", () => {
		const samples = [
			"Rōma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (caq)", () => {
		assert.equal(p.parse("1 Kòrin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kòr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kòrin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kòr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (caq)", () => {
		const samples = [
			"1 Kòrin 1:1",
			"1 Kòr 1:1",
			"1. Kòrin 1:1",
			"1. Kòr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (caq)", () => {
		assert.equal(p.parse("2 Kòrin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kòr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kòrin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kòr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (caq)", () => {
		const samples = [
			"2 Kòrin 1:1",
			"2 Kòr 1:1",
			"2. Kòrin 1:1",
			"2. Kòr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (caq)", () => {
		assert.equal(p.parse("Kòlòsī 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (caq)", () => {
		const samples = [
			"Kòlòsī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (caq)", () => {
		assert.equal(p.parse("Kalatī 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (caq)", () => {
		const samples = [
			"Kalatī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (caq)", () => {
		assert.equal(p.parse("Efisös 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (caq)", () => {
		const samples = [
			"Efisös 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (caq)", () => {
		assert.equal(p.parse("Filipī 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (caq)", () => {
		const samples = [
			"Filipī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (caq)", () => {
		assert.equal(p.parse("1 Tösalònikē 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tösalònikē 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (caq)", () => {
		const samples = [
			"1 Tösalònikē 1:1",
			"1. Tösalònikē 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (caq)", () => {
		assert.equal(p.parse("2 Tösalònikē 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tösalònikē 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (caq)", () => {
		const samples = [
			"2 Tösalònikē 1:1",
			"2. Tösalònikē 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (caq)", () => {
		assert.equal(p.parse("1 Timòtī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tomòtī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timòtī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tomòtī 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (caq)", () => {
		const samples = [
			"1 Timòtī 1:1",
			"1 Tomòtī 1:1",
			"1. Timòtī 1:1",
			"1. Tomòtī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (caq)", () => {
		assert.equal(p.parse("2 Timòtī 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tomòtī 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timòtī 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tomòtī 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (caq)", () => {
		const samples = [
			"2 Timòtī 1:1",
			"2 Tomòtī 1:1",
			"2. Timòtī 1:1",
			"2. Tomòtī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (caq)", () => {
		assert.equal(p.parse("Taitös 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (caq)", () => {
		const samples = [
			"Taitös 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (caq)", () => {
		assert.equal(p.parse("Filimòn 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (caq)", () => {
		const samples = [
			"Filimòn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (caq)", () => {
		assert.equal(p.parse("Heprāi 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (caq)", () => {
		const samples = [
			"Heprāi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (caq)", () => {
		assert.equal(p.parse("Yāköp 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (caq)", () => {
		const samples = [
			"Yāköp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (caq)", () => {
		assert.equal(p.parse("1 Pītör 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pītör 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (caq)", () => {
		const samples = [
			"1 Pītör 1:1",
			"1. Pītör 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (caq)", () => {
		assert.equal(p.parse("2 Pītör 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pītör 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (caq)", () => {
		const samples = [
			"2 Pītör 1:1",
			"2. Pītör 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (caq)", () => {
		assert.equal(p.parse("Yūt 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (caq)", () => {
		const samples = [
			"Yūt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (caq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (caq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yôhan - 3 Yôhan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yôhan – 3 Yôhan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yôhan — 3 Yôhan").osis(), "1John.1-3John.1");
	});
});
