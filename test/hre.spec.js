import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hre.js";

describe("Localized book Gen (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hre)", () => {
		assert.equal(p.parse("Bìac Baxèm 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Bb 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hre)", () => {
		const samples = [
			"Bìac Baxèm 1:1",
			"Bb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hre)", () => {
		assert.equal(p.parse("Loh Enh Aicàp 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Lea 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hre)", () => {
		const samples = [
			"Loh Enh Aicàp 1:1",
			"Lea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hre)", () => {
		assert.equal(p.parse("Lêwi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hre)", () => {
		const samples = [
			"Lêwi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hre)", () => {
		assert.equal(p.parse("Sôq Jàn 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Sj 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hre)", () => {
		const samples = [
			"Sôq Jàn 1:1",
			"Sj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hre)", () => {
		assert.equal(p.parse("Bàu Ha-on 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ha-on 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hre)", () => {
		const samples = [
			"Bàu Ha-on 1:1",
			"Ha-on 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hre)", () => {
		assert.equal(p.parse("Bìac Mahno 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Bm 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hre)", () => {
		const samples = [
			"Bìac Mahno 1:1",
			"Bm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hre)", () => {
		assert.equal(p.parse("Ranenh Achìh Hlài 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Rah 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hre)", () => {
		const samples = [
			"Ranenh Achìh Hlài 1:1",
			"Rah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hre)", () => {
		assert.equal(p.parse("Jôsuê 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jôs 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hre)", () => {
		const samples = [
			"Jôsuê 1:1",
			"Jôs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hre)", () => {
		assert.equal(p.parse("'Bài Cwan Hadrah 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Bch 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hre)", () => {
		const samples = [
			"'Bài Cwan Hadrah 1:1",
			"Bch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hre)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hre)", () => {
		const samples = [
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hre)", () => {
		assert.equal(p.parse("Êsai 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hre)", () => {
		const samples = [
			"Êsai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hre)", () => {
		assert.equal(p.parse("1 Sa-mu-ên 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sa-mu-ên 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hre)", () => {
		const samples = [
			"1 Sa-mu-ên 1:1",
			"1. Sa-mu-ên 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hre)", () => {
		assert.equal(p.parse("2 Sa-mu-ên 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sa-mu-ên 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hre)", () => {
		const samples = [
			"2 Sa-mu-ên 1:1",
			"2. Sa-mu-ên 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hre)", () => {
		assert.equal(p.parse("1 'Bài Bùa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. 'Bài Bùa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Bùa 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hre)", () => {
		const samples = [
			"1 'Bài Bùa 1:1",
			"1. 'Bài Bùa 1:1",
			"1Bùa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hre)", () => {
		assert.equal(p.parse("2 'Bài Bùa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. 'Bài Bùa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Bùa 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hre)", () => {
		const samples = [
			"2 'Bài Bùa 1:1",
			"2. 'Bài Bùa 1:1",
			"2Bùa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hre)", () => {
		assert.equal(p.parse("1 'Nhòng Bùa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. 'Nhòng Bùa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Nb 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hre)", () => {
		const samples = [
			"1 'Nhòng Bùa 1:1",
			"1. 'Nhòng Bùa 1:1",
			"1Nb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hre)", () => {
		assert.equal(p.parse("2 'Nhòng Bùa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. 'Nhòng Bùa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Nb 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hre)", () => {
		const samples = [
			"2 'Nhòng Bùa 1:1",
			"2. 'Nhòng Bùa 1:1",
			"2Nb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hre)", () => {
		assert.equal(p.parse("Êxra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hre)", () => {
		const samples = [
			"Êxra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hre)", () => {
		assert.equal(p.parse("Nê-hê-mi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nêh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hre)", () => {
		const samples = [
			"Nê-hê-mi 1:1",
			"Nêh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hre)", () => {
		assert.equal(p.parse("Êxtê 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hre)", () => {
		const samples = [
			"Êxtê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hre)", () => {
		assert.equal(p.parse("Jop 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hre)", () => {
		const samples = [
			"Jop 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hre)", () => {
		assert.equal(p.parse("'Bŏi Calêu Plình 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Bcp 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hre)", () => {
		const samples = [
			"'Bŏi Calêu Plình 1:1",
			"Bcp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hre)", () => {
		assert.equal(p.parse("Bàu Rabiaq 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Br 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hre)", () => {
		const samples = [
			"Bàu Rabiaq 1:1",
			"Br 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hre)", () => {
		assert.equal(p.parse("Bàu Anoi Hnài 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Bah 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hre)", () => {
		const samples = [
			"Bàu Anoi Hnài 1:1",
			"Bah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hre)", () => {
		assert.equal(p.parse("'Bŏi Calêu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Bc 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hre)", () => {
		const samples = [
			"'Bŏi Calêu 1:1",
			"Bc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hre)", () => {
		assert.equal(p.parse("Jê-rê-mi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jêr 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hre)", () => {
		const samples = [
			"Jê-rê-mi 1:1",
			"Jêr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hre)", () => {
		assert.equal(p.parse("Ê-xê-chi-ên 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Êxê 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hre)", () => {
		const samples = [
			"Ê-xê-chi-ên 1:1",
			"Êxê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hre)", () => {
		assert.equal(p.parse("Đa-ni-ên 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Đan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hre)", () => {
		const samples = [
			"Đa-ni-ên 1:1",
			"Đan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hre)", () => {
		assert.equal(p.parse("Ôsê 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hre)", () => {
		const samples = [
			"Ôsê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hre)", () => {
		assert.equal(p.parse("Jôên 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hre)", () => {
		const samples = [
			"Jôên 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hre)", () => {
		assert.equal(p.parse("Amôt 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hre)", () => {
		const samples = [
			"Amôt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hre)", () => {
		assert.equal(p.parse("Apđia 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hre)", () => {
		const samples = [
			"Apđia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hre)", () => {
		assert.equal(p.parse("Jôna 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hre)", () => {
		const samples = [
			"Jôna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hre)", () => {
		assert.equal(p.parse("Mica 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hre)", () => {
		const samples = [
			"Mica 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hre)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hre)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hre)", () => {
		assert.equal(p.parse("Ha-ba-cuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hre)", () => {
		const samples = [
			"Ha-ba-cuc 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hre)", () => {
		assert.equal(p.parse("Sô-phô-ni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sôph 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hre)", () => {
		const samples = [
			"Sô-phô-ni 1:1",
			"Sôph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hre)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hre)", () => {
		const samples = [
			"Hagai 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hre)", () => {
		assert.equal(p.parse("Xa-cha-ri 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Xach 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hre)", () => {
		const samples = [
			"Xa-cha-ri 1:1",
			"Xach 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hre)", () => {
		assert.equal(p.parse("Ma-la-chi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hre)", () => {
		const samples = [
			"Ma-la-chi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hre)", () => {
		assert.equal(p.parse("Mathêu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hre)", () => {
		const samples = [
			"Mathêu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hre)", () => {
		assert.equal(p.parse("Mŏc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hre)", () => {
		const samples = [
			"Mŏc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hre)", () => {
		assert.equal(p.parse("Luca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hre)", () => {
		const samples = [
			"Luca 1:1",
			"Luc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hre)", () => {
		assert.equal(p.parse("1Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jon 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hre)", () => {
		const samples = [
			"1Jon 1:1",
			"1 Jon 1:1",
			"1. Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hre)", () => {
		assert.equal(p.parse("2Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jon 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hre)", () => {
		const samples = [
			"2Jon 1:1",
			"2 Jon 1:1",
			"2. Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hre)", () => {
		assert.equal(p.parse("3 Jon 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jon 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hre)", () => {
		const samples = [
			"3 Jon 1:1",
			"3Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hre)", () => {
		assert.equal(p.parse("Jon 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hre)", () => {
		const samples = [
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hre)", () => {
		assert.equal(p.parse("Bìac Yiang Hadròih 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Byh 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hre)", () => {
		const samples = [
			"Bìac Yiang Hadròih 1:1",
			"Byh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hre)", () => {
		assert.equal(p.parse("Rôma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rôm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hre)", () => {
		const samples = [
			"Rôma 1:1",
			"Rôm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hre)", () => {
		assert.equal(p.parse("1 Cô-rinh-tô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Cô-rinh-tô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cô 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hre)", () => {
		const samples = [
			"1 Cô-rinh-tô 1:1",
			"1. Cô-rinh-tô 1:1",
			"1Cô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hre)", () => {
		assert.equal(p.parse("2 Cô-rinh-tô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Cô-rinh-tô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cô 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hre)", () => {
		const samples = [
			"2 Cô-rinh-tô 1:1",
			"2. Cô-rinh-tô 1:1",
			"2Cô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hre)", () => {
		assert.equal(p.parse("Cô-lô-se 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Côl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hre)", () => {
		const samples = [
			"Cô-lô-se 1:1",
			"Côl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hre)", () => {
		assert.equal(p.parse("Ga-la-ti 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hre)", () => {
		const samples = [
			"Ga-la-ti 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hre)", () => {
		assert.equal(p.parse("Ê-phê-sô 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Êph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hre)", () => {
		const samples = [
			"Ê-phê-sô 1:1",
			"Êph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hre)", () => {
		assert.equal(p.parse("Philip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hre)", () => {
		const samples = [
			"Philip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hre)", () => {
		assert.equal(p.parse("1 Tê-sa-lô-ni-ca 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tê-sa-lô-ni-ca 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tês 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hre)", () => {
		const samples = [
			"1 Tê-sa-lô-ni-ca 1:1",
			"1. Tê-sa-lô-ni-ca 1:1",
			"1Tês 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hre)", () => {
		assert.equal(p.parse("2 Tê-sa-lô-ni-ca 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tê-sa-lô-ni-ca 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tês 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hre)", () => {
		const samples = [
			"2 Tê-sa-lô-ni-ca 1:1",
			"2. Tê-sa-lô-ni-ca 1:1",
			"2Tês 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hre)", () => {
		assert.equal(p.parse("1 Ti-mô-thê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti-mô-thê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hre)", () => {
		const samples = [
			"1 Ti-mô-thê 1:1",
			"1. Ti-mô-thê 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hre)", () => {
		assert.equal(p.parse("2 Ti-mô-thê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti-mô-thê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hre)", () => {
		const samples = [
			"2 Ti-mô-thê 1:1",
			"2. Ti-mô-thê 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hre)", () => {
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hre)", () => {
		const samples = [
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hre)", () => {
		assert.equal(p.parse("Phi-lê-môn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hre)", () => {
		const samples = [
			"Phi-lê-môn 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hre)", () => {
		assert.equal(p.parse("Hêbru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hêb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hre)", () => {
		const samples = [
			"Hêbru 1:1",
			"Hêb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hre)", () => {
		assert.equal(p.parse("Jacò 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jac 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hre)", () => {
		const samples = [
			"Jacò 1:1",
			"Jac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hre)", () => {
		assert.equal(p.parse("1 Pêtrô 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pêtrô 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pêt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hre)", () => {
		const samples = [
			"1 Pêtrô 1:1",
			"1. Pêtrô 1:1",
			"1Pêt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hre)", () => {
		assert.equal(p.parse("2 Pêtrô 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pêtrô 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pêt 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hre)", () => {
		const samples = [
			"2 Pêtrô 1:1",
			"2. Pêtrô 1:1",
			"2Pêt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hre)", () => {
		assert.equal(p.parse("Juđe 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juđ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hre)", () => {
		const samples = [
			"Juđe 1:1",
			"Juđ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (hre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hre)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jon - 3 Jon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jon – 3 Jon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jon — 3 Jon").osis(), "1John.1-3John.1");
	});
});
