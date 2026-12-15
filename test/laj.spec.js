import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/laj.js";

describe("Localized book Gen (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (laj)", () => {
		assert.equal(p.parse("Agege 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Age. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (laj)", () => {
		const samples = [
			"Agege 1:1",
			"Age. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (laj)", () => {
		assert.equal(p.parse("Yaa 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (laj)", () => {
		const samples = [
			"Yaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (laj)", () => {
		assert.equal(p.parse("Olev. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Olevi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (laj)", () => {
		const samples = [
			"Olev. 1:1",
			"Olevi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (laj)", () => {
		assert.equal(p.parse("Wel 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (laj)", () => {
		const samples = [
			"Wel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (laj)", () => {
		assert.equal(p.parse("Wer Koko 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Koko 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (laj)", () => {
		const samples = [
			"Wer Koko 1:1",
			"Koko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (laj)", () => {
		assert.equal(p.parse("Nyut a Lakana 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Nyut 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (laj)", () => {
		const samples = [
			"Nyut a Lakana 1:1",
			"Nyut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (laj)", () => {
		assert.equal(p.parse("Lodo Cik 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Lodo 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (laj)", () => {
		const samples = [
			"Lodo Cik 1:1",
			"Lodo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (laj)", () => {
		assert.equal(p.parse("Yocwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yoc. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (laj)", () => {
		const samples = [
			"Yocwa 1:1",
			"Yoc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (laj)", () => {
		assert.equal(p.parse("Oŋolkop 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Oŋol. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (laj)", () => {
		const samples = [
			"Oŋolkop 1:1",
			"Oŋol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (laj)", () => {
		assert.equal(p.parse("Luci 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (laj)", () => {
		const samples = [
			"Luci 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (laj)", () => {
		assert.equal(p.parse("Icaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ica. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (laj)", () => {
		const samples = [
			"Icaya 1:1",
			"Ica. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (laj)", () => {
		assert.equal(p.parse("1 Camwiri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Cam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Camwiri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Cam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (laj)", () => {
		const samples = [
			"1 Camwiri 1:1",
			"1 Cam. 1:1",
			"1. Camwiri 1:1",
			"1. Cam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (laj)", () => {
		assert.equal(p.parse("2 Camwiri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Cam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Camwiri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Cam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (laj)", () => {
		const samples = [
			"2 Camwiri 1:1",
			"2 Cam. 1:1",
			"2. Camwiri 1:1",
			"2. Cam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (laj)", () => {
		assert.equal(p.parse("1 Obakki 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Obak. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Obakki 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Obak. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (laj)", () => {
		const samples = [
			"1 Obakki 1:1",
			"1 Obak. 1:1",
			"1. Obakki 1:1",
			"1. Obak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (laj)", () => {
		assert.equal(p.parse("2 Obakki 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Obak. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Obakki 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Obak. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (laj)", () => {
		const samples = [
			"2 Obakki 1:1",
			"2 Obak. 1:1",
			"2. Obakki 1:1",
			"2. Obak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (laj)", () => {
		assert.equal(p.parse("1 Tekwaro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Tek. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Tekwaro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Tek. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (laj)", () => {
		const samples = [
			"1 Tekwaro 1:1",
			"1 Tek. 1:1",
			"1. Tekwaro 1:1",
			"1. Tek. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (laj)", () => {
		assert.equal(p.parse("2 Tekwaro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Tek. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Tekwaro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Tek. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (laj)", () => {
		const samples = [
			"2 Tekwaro 1:1",
			"2 Tek. 1:1",
			"2. Tekwaro 1:1",
			"2. Tek. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (laj)", () => {
		assert.equal(p.parse("Ejira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Eji. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (laj)", () => {
		const samples = [
			"Ejira 1:1",
			"Eji. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (laj)", () => {
		assert.equal(p.parse("Nekemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nek. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (laj)", () => {
		const samples = [
			"Nekemia 1:1",
			"Nek. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (laj)", () => {
		assert.equal(p.parse("Ecita 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (laj)", () => {
		const samples = [
			"Ecita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (laj)", () => {
		assert.equal(p.parse("Yubu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (laj)", () => {
		const samples = [
			"Yubu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (laj)", () => {
		assert.equal(p.parse("Jabuli 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Jab. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (laj)", () => {
		const samples = [
			"Jabuli 1:1",
			"Jab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (laj)", () => {
		assert.equal(p.parse("Carokop 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Caro. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (laj)", () => {
		const samples = [
			"Carokop 1:1",
			"Caro. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (laj)", () => {
		assert.equal(p.parse("Arabkop 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Arab. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (laj)", () => {
		const samples = [
			"Arabkop 1:1",
			"Arab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (laj)", () => {
		assert.equal(p.parse("Wer a Culeman 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wer 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (laj)", () => {
		const samples = [
			"Wer a Culeman 1:1",
			"Wer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (laj)", () => {
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (laj)", () => {
		const samples = [
			"Jeremia 1:1",
			"Jer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (laj)", () => {
		assert.equal(p.parse("Ejekeri 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ejek. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (laj)", () => {
		const samples = [
			"Ejekeri 1:1",
			"Ejek. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (laj)", () => {
		assert.equal(p.parse("Danieri 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (laj)", () => {
		const samples = [
			"Danieri 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (laj)", () => {
		assert.equal(p.parse("Kocea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Koc. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (laj)", () => {
		const samples = [
			"Kocea 1:1",
			"Koc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (laj)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (laj)", () => {
		const samples = [
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (laj)", () => {
		assert.equal(p.parse("Amoc 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (laj)", () => {
		const samples = [
			"Amoc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (laj)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (laj)", () => {
		const samples = [
			"Obadia 1:1",
			"Obad. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (laj)", () => {
		assert.equal(p.parse("Yon. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (laj)", () => {
		const samples = [
			"Yon. 1:1",
			"Yona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (laj)", () => {
		assert.equal(p.parse("Mik. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (laj)", () => {
		const samples = [
			"Mik. 1:1",
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (laj)", () => {
		assert.equal(p.parse("Nakum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nak. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (laj)", () => {
		const samples = [
			"Nakum 1:1",
			"Nak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (laj)", () => {
		assert.equal(p.parse("Abakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abak. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (laj)", () => {
		const samples = [
			"Abakuk 1:1",
			"Abak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (laj)", () => {
		assert.equal(p.parse("Jepania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Jep. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (laj)", () => {
		const samples = [
			"Jepania 1:1",
			"Jep. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (laj)", () => {
		assert.equal(p.parse("Aggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Agg. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (laj)", () => {
		const samples = [
			"Aggai 1:1",
			"Agg. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (laj)", () => {
		assert.equal(p.parse("Jekeria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Jek. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (laj)", () => {
		const samples = [
			"Jekeria 1:1",
			"Jek. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (laj)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (laj)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (laj)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (laj)", () => {
		const samples = [
			"Matayo 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (laj)", () => {
		assert.equal(p.parse("Marako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (laj)", () => {
		const samples = [
			"Marako 1:1",
			"Mar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (laj)", () => {
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (laj)", () => {
		const samples = [
			"Luk. 1:1",
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (laj)", () => {
		assert.equal(p.parse("1 Lakana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Lak. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Lakana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Lak. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (laj)", () => {
		const samples = [
			"1 Lakana 1:1",
			"1 Lak. 1:1",
			"1. Lakana 1:1",
			"1. Lak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (laj)", () => {
		assert.equal(p.parse("2 Lakana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Lak. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Lakana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Lak. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (laj)", () => {
		const samples = [
			"2 Lakana 1:1",
			"2 Lak. 1:1",
			"2. Lakana 1:1",
			"2. Lak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (laj)", () => {
		assert.equal(p.parse("3 Lakana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Lak. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Lakana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Lak. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (laj)", () => {
		const samples = [
			"3 Lakana 1:1",
			"3 Lak. 1:1",
			"3. Lakana 1:1",
			"3. Lak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (laj)", () => {
		assert.equal(p.parse("Lakana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Lak. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (laj)", () => {
		const samples = [
			"Lakana 1:1",
			"Lak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (laj)", () => {
		assert.equal(p.parse("Tic Okwena 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tic 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (laj)", () => {
		const samples = [
			"Tic Okwena 1:1",
			"Tic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (laj)", () => {
		assert.equal(p.parse("Jo Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (laj)", () => {
		const samples = [
			"Jo Roma 1:1",
			"Rom. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (laj)", () => {
		assert.equal(p.parse("1 Korinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (laj)", () => {
		const samples = [
			"1 Korinti 1:1",
			"1 Kor. 1:1",
			"1. Korinti 1:1",
			"1. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (laj)", () => {
		assert.equal(p.parse("2 Korinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (laj)", () => {
		const samples = [
			"2 Korinti 1:1",
			"2 Kor. 1:1",
			"2. Korinti 1:1",
			"2. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (laj)", () => {
		assert.equal(p.parse("Jo Kolocai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (laj)", () => {
		const samples = [
			"Jo Kolocai 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (laj)", () => {
		assert.equal(p.parse("Jo Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (laj)", () => {
		const samples = [
			"Jo Galatia 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (laj)", () => {
		assert.equal(p.parse("Jo Epeco 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epeco 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (laj)", () => {
		const samples = [
			"Jo Epeco 1:1",
			"Epeco 1:1",
			"Ep. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (laj)", () => {
		assert.equal(p.parse("Jo Pilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (laj)", () => {
		const samples = [
			"Jo Pilipi 1:1",
			"Pil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (laj)", () => {
		assert.equal(p.parse("1 Jo Tecalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tec. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Jo Tecalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tec. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (laj)", () => {
		const samples = [
			"1 Jo Tecalonika 1:1",
			"1 Tec. 1:1",
			"1. Jo Tecalonika 1:1",
			"1. Tec. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (laj)", () => {
		assert.equal(p.parse("2 Jo Tecalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tec. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Jo Tecalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tec. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (laj)", () => {
		const samples = [
			"2 Jo Tecalonika 1:1",
			"2 Tec. 1:1",
			"2. Jo Tecalonika 1:1",
			"2. Tec. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (laj)", () => {
		assert.equal(p.parse("1 Temoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tem. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Temoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tem. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (laj)", () => {
		const samples = [
			"1 Temoteo 1:1",
			"1 Tem. 1:1",
			"1. Temoteo 1:1",
			"1. Tem. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (laj)", () => {
		assert.equal(p.parse("2 Temoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tem. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Temoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tem. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (laj)", () => {
		const samples = [
			"2 Temoteo 1:1",
			"2 Tem. 1:1",
			"2. Temoteo 1:1",
			"2. Tem. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (laj)", () => {
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (laj)", () => {
		const samples = [
			"Tit. 1:1",
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (laj)", () => {
		assert.equal(p.parse("Pilemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pile 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (laj)", () => {
		const samples = [
			"Pilemon 1:1",
			"Pile 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (laj)", () => {
		assert.equal(p.parse("Jo Eburania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (laj)", () => {
		const samples = [
			"Jo Eburania 1:1",
			"Eb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (laj)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (laj)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (laj)", () => {
		assert.equal(p.parse("1 Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (laj)", () => {
		const samples = [
			"1 Petero 1:1",
			"1 Pet. 1:1",
			"1. Petero 1:1",
			"1. Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (laj)", () => {
		assert.equal(p.parse("2 Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (laj)", () => {
		const samples = [
			"2 Petero 1:1",
			"2 Pet. 1:1",
			"2. Petero 1:1",
			"2. Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (laj)", () => {
		assert.equal(p.parse("Jud. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (laj)", () => {
		const samples = [
			"Jud. 1:1",
			"Juda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (laj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (laj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Lakana - 3 Lakana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Lakana – 3 Lakana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Lakana — 3 Lakana").osis(), "1John.1-3John.1");
	});
});
