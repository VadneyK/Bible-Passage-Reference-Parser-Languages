import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/pmf.js";

describe("Localized book Gen (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (pmf)", () => {
		assert.equal(p.parse("Pomulanya 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Palaburu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Pal. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (pmf)", () => {
		const samples = [
			"Pomulanya 1:1",
			"Palaburu 1:1",
			"Pal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (pmf)", () => {
		assert.equal(p.parse("Posuwunya 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Paosu 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Pa. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (pmf)", () => {
		const samples = [
			"Posuwunya 1:1",
			"Paosu 1:1",
			"Pa. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (pmf)", () => {
		assert.equal(p.parse("Palaong nto Pampue 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tadumpanyomba 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Imamat 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tad. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (pmf)", () => {
		const samples = [
			"Palaong nto Pampue 1:1",
			"Tadumpanyomba 1:1",
			"Imamat 1:1",
			"Tad. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (pmf)", () => {
		assert.equal(p.parse("Pombilang 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Paimba 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Pai. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (pmf)", () => {
		const samples = [
			"Pombilang 1:1",
			"Paimba 1:1",
			"Pai. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (pmf)", () => {
		assert.equal(p.parse("Potumangi 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ratapan 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Pot. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (pmf)", () => {
		const samples = [
			"Potumangi 1:1",
			"Ratapan 1:1",
			"Pot. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (pmf)", () => {
		assert.equal(p.parse("Pepatongawa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pangkita 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pepat. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (pmf)", () => {
		const samples = [
			"Pepatongawa 1:1",
			"Pangkita 1:1",
			"Pepat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (pmf)", () => {
		assert.equal(p.parse("Pawali 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ulang 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Paw. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (pmf)", () => {
		const samples = [
			"Pawali 1:1",
			"Ulang 1:1",
			"Paw. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (pmf)", () => {
		assert.equal(p.parse("Yosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (pmf)", () => {
		const samples = [
			"Yosua 1:1",
			"Yos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (pmf)", () => {
		assert.equal(p.parse("To Pabotus nTo Israel 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Tadulako 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Tdu. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (pmf)", () => {
		const samples = [
			"To Pabotus nTo Israel 1:1",
			"Tadulako 1:1",
			"Tdu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (pmf)", () => {
		assert.equal(p.parse("Rut. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruti 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (pmf)", () => {
		const samples = [
			"Rut. 1:1",
			"Ruti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (pmf)", () => {
		assert.equal(p.parse("Yesaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yes. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (pmf)", () => {
		const samples = [
			"Yesaya 1:1",
			"Yes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (pmf)", () => {
		assert.equal(p.parse("1 Semueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sem. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Semueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sem. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (pmf)", () => {
		const samples = [
			"1 Semueli 1:1",
			"1 Samuel 1:1",
			"1 Sem. 1:1",
			"1. Semueli 1:1",
			"1. Samuel 1:1",
			"1. Sem. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (pmf)", () => {
		assert.equal(p.parse("2 Semueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sem. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Semueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sem. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (pmf)", () => {
		const samples = [
			"2 Semueli 1:1",
			"2 Samuel 1:1",
			"2 Sem. 1:1",
			"2. Semueli 1:1",
			"2. Samuel 1:1",
			"2. Sem. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (pmf)", () => {
		assert.equal(p.parse("1 Raja-Raja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Raj. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Raja-Raja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Raj. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (pmf)", () => {
		const samples = [
			"1 Raja-Raja 1:1",
			"1 Raj. 1:1",
			"1. Raja-Raja 1:1",
			"1. Raj. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (pmf)", () => {
		assert.equal(p.parse("2 Raja-Raja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Raj. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Raja-Raja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Raj. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (pmf)", () => {
		const samples = [
			"2 Raja-Raja 1:1",
			"2 Raj. 1:1",
			"2. Raja-Raja 1:1",
			"2. Raj. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (pmf)", () => {
		assert.equal(p.parse("1 Tawarikh 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Tawari 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Taw. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Tawarikh 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Tawari 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Taw. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (pmf)", () => {
		const samples = [
			"1 Tawarikh 1:1",
			"1 Tawari 1:1",
			"1 Taw. 1:1",
			"1. Tawarikh 1:1",
			"1. Tawari 1:1",
			"1. Taw. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (pmf)", () => {
		assert.equal(p.parse("2 Tawarikh 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Tawari 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Taw. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Tawarikh 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Tawari 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Taw. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (pmf)", () => {
		const samples = [
			"2 Tawarikh 1:1",
			"2 Tawari 1:1",
			"2 Taw. 1:1",
			"2. Tawarikh 1:1",
			"2. Tawari 1:1",
			"2. Taw. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (pmf)", () => {
		assert.equal(p.parse("Esira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Es. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (pmf)", () => {
		const samples = [
			"Esira 1:1",
			"Es. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (pmf)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (pmf)", () => {
		const samples = [
			"Nehemia 1:1",
			"Neh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (pmf)", () => {
		assert.equal(p.parse("Seteri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Set. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (pmf)", () => {
		const samples = [
			"Seteri 1:1",
			"Set. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (pmf)", () => {
		assert.equal(p.parse("Ayubi 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ayu. 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (pmf)", () => {
		const samples = [
			"Ayubi 1:1",
			"Ayu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (pmf)", () => {
		assert.equal(p.parse("Polinga 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Masmur 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Pol. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (pmf)", () => {
		const samples = [
			"Polinga 1:1",
			"Masmur 1:1",
			"Pol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (pmf)", () => {
		assert.equal(p.parse("Patada 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pat. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (pmf)", () => {
		const samples = [
			"Patada 1:1",
			"Pat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (pmf)", () => {
		assert.equal(p.parse("Topotuntu 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Top. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (pmf)", () => {
		const samples = [
			"Topotuntu 1:1",
			"Top. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (pmf)", () => {
		assert.equal(p.parse("Ngayu I Ncalomo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ng. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (pmf)", () => {
		const samples = [
			"Ngayu I Ncalomo 1:1",
			"Ng. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (pmf)", () => {
		assert.equal(p.parse("Yeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (pmf)", () => {
		const samples = [
			"Yeremia 1:1",
			"Yer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (pmf)", () => {
		assert.equal(p.parse("Yehesikieli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Yeh. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (pmf)", () => {
		const samples = [
			"Yehesikieli 1:1",
			"Yeh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (pmf)", () => {
		assert.equal(p.parse("Danieli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (pmf)", () => {
		const samples = [
			"Danieli 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (pmf)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (pmf)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (pmf)", () => {
		assert.equal(p.parse("Yoeli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yo. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (pmf)", () => {
		const samples = [
			"Yoeli 1:1",
			"Yo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (pmf)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (pmf)", () => {
		const samples = [
			"Amosi 1:1",
			"Am. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (pmf)", () => {
		assert.equal(p.parse("Obaja 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (pmf)", () => {
		const samples = [
			"Obaja 1:1",
			"Ob. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (pmf)", () => {
		assert.equal(p.parse("Yunus 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (pmf)", () => {
		const samples = [
			"Yunus 1:1",
			"Yon. 1:1",
			"Yona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (pmf)", () => {
		assert.equal(p.parse("Mikha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (pmf)", () => {
		const samples = [
			"Mikha 1:1",
			"Mika 1:1",
			"Mi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (pmf)", () => {
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (pmf)", () => {
		const samples = [
			"Nah. 1:1",
			"Nahu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (pmf)", () => {
		assert.equal(p.parse("Habaku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (pmf)", () => {
		const samples = [
			"Habaku 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (pmf)", () => {
		assert.equal(p.parse("Sepanya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sep. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (pmf)", () => {
		const samples = [
			"Sepanya 1:1",
			"Sep. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (pmf)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (pmf)", () => {
		const samples = [
			"Hagai 1:1",
			"Hag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (pmf)", () => {
		assert.equal(p.parse("Sakharia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sak. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (pmf)", () => {
		const samples = [
			"Sakharia 1:1",
			"Sakaria 1:1",
			"Sak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (pmf)", () => {
		assert.equal(p.parse("Maleaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (pmf)", () => {
		const samples = [
			"Maleaki 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (pmf)", () => {
		assert.equal(p.parse("Matius 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (pmf)", () => {
		const samples = [
			"Matius 1:1",
			"Matiu 1:1",
			"Mat. 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (pmf)", () => {
		assert.equal(p.parse("Marakusi 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (pmf)", () => {
		const samples = [
			"Marakusi 1:1",
			"Markus 1:1",
			"Mrk. 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (pmf)", () => {
		assert.equal(p.parse("Lukasi 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (pmf)", () => {
		const samples = [
			"Lukasi 1:1",
			"Lukas 1:1",
			"Luk. 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (pmf)", () => {
		assert.equal(p.parse("1 Yohanes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohanes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (pmf)", () => {
		const samples = [
			"1 Yohanes 1:1",
			"1 Yohane 1:1",
			"1 Yoh. 1:1",
			"1. Yohanes 1:1",
			"1. Yohane 1:1",
			"1. Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (pmf)", () => {
		assert.equal(p.parse("2 Yohanes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohanes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (pmf)", () => {
		const samples = [
			"2 Yohanes 1:1",
			"2 Yohane 1:1",
			"2 Yoh. 1:1",
			"2. Yohanes 1:1",
			"2. Yohane 1:1",
			"2. Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (pmf)", () => {
		assert.equal(p.parse("3 Yohanes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohanes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoh. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (pmf)", () => {
		const samples = [
			"3 Yohanes 1:1",
			"3 Yohane 1:1",
			"3 Yoh. 1:1",
			"3. Yohanes 1:1",
			"3. Yohane 1:1",
			"3. Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (pmf)", () => {
		assert.equal(p.parse("Yohanes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (pmf)", () => {
		const samples = [
			"Yohanes 1:1",
			"Yohane 1:1",
			"Yoh. 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (pmf)", () => {
		assert.equal(p.parse("Palaong mPomakau i mPue Yesu 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Potetala Wa'a Ncuro 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Palaong mPomakau 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Pwn. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (pmf)", () => {
		const samples = [
			"Palaong mPomakau i mPue Yesu 1:1",
			"Potetala Wa'a Ncuro 1:1",
			"Palaong mPomakau 1:1",
			"Pwn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (pmf)", () => {
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (pmf)", () => {
		const samples = [
			"Rom. 1:1",
			"Roma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (pmf)", () => {
		assert.equal(p.parse("1 Korintus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (pmf)", () => {
		const samples = [
			"1 Korintus 1:1",
			"1 Korinti 1:1",
			"1 Kor. 1:1",
			"1. Korintus 1:1",
			"1. Korinti 1:1",
			"1. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (pmf)", () => {
		assert.equal(p.parse("2 Korintus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (pmf)", () => {
		const samples = [
			"2 Korintus 1:1",
			"2 Korinti 1:1",
			"2 Kor. 1:1",
			"2. Korintus 1:1",
			"2. Korinti 1:1",
			"2. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (pmf)", () => {
		assert.equal(p.parse("Kolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (pmf)", () => {
		const samples = [
			"Kolose 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (pmf)", () => {
		assert.equal(p.parse("Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (pmf)", () => {
		const samples = [
			"Galatia 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (pmf)", () => {
		assert.equal(p.parse("Epesus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epesu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (pmf)", () => {
		const samples = [
			"Epesus 1:1",
			"Epesu 1:1",
			"Ep. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (pmf)", () => {
		assert.equal(p.parse("Pilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Plp. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (pmf)", () => {
		const samples = [
			"Pilipi 1:1",
			"Plp. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (pmf)", () => {
		assert.equal(p.parse("1 Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (pmf)", () => {
		const samples = [
			"1 Tesalonika 1:1",
			"1 Tes. 1:1",
			"1. Tesalonika 1:1",
			"1. Tes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (pmf)", () => {
		assert.equal(p.parse("2 Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (pmf)", () => {
		const samples = [
			"2 Tesalonika 1:1",
			"2 Tes. 1:1",
			"2. Tesalonika 1:1",
			"2. Tes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (pmf)", () => {
		assert.equal(p.parse("1 Timotius 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotiu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotius 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotiu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (pmf)", () => {
		const samples = [
			"1 Timotius 1:1",
			"1 Timotiu 1:1",
			"1 Tim. 1:1",
			"1. Timotius 1:1",
			"1. Timotiu 1:1",
			"1. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (pmf)", () => {
		assert.equal(p.parse("2 Timotius 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotiu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotius 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotiu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (pmf)", () => {
		const samples = [
			"2 Timotius 1:1",
			"2 Timotiu 1:1",
			"2 Tim. 1:1",
			"2. Timotius 1:1",
			"2. Timotiu 1:1",
			"2. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (pmf)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (pmf)", () => {
		const samples = [
			"Titus 1:1",
			"Tit. 1:1",
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (pmf)", () => {
		assert.equal(p.parse("Pilemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilemo 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Plm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (pmf)", () => {
		const samples = [
			"Pilemon 1:1",
			"Pilemo 1:1",
			"Plm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (pmf)", () => {
		assert.equal(p.parse("Ibarani 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibrani 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ib. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (pmf)", () => {
		const samples = [
			"Ibarani 1:1",
			"Ibrani 1:1",
			"Ib. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (pmf)", () => {
		assert.equal(p.parse("Yakobus 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakobu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (pmf)", () => {
		const samples = [
			"Yakobus 1:1",
			"Yakobu 1:1",
			"Yak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (pmf)", () => {
		assert.equal(p.parse("1 Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Ptr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Ptr. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (pmf)", () => {
		const samples = [
			"1 Petrus 1:1",
			"1 Peturu 1:1",
			"1 Ptr. 1:1",
			"1. Petrus 1:1",
			"1. Peturu 1:1",
			"1. Ptr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (pmf)", () => {
		assert.equal(p.parse("2 Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Ptr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Ptr. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (pmf)", () => {
		const samples = [
			"2 Petrus 1:1",
			"2 Peturu 1:1",
			"2 Ptr. 1:1",
			"2. Petrus 1:1",
			"2. Peturu 1:1",
			"2. Ptr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (pmf)", () => {
		assert.equal(p.parse("I Yudas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yudasi 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yudas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (pmf)", () => {
		const samples = [
			"I Yudas 1:1",
			"Yudasi 1:1",
			"Yudas 1:1",
			"Yud. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (pmf)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (pmf)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (pmf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (pmf)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohanes - 3 Yohanes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohanes – 3 Yohanes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohanes — 3 Yohanes").osis(), "1John.1-3John.1");
	});
});
