import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tyv.js";

describe("Localized book Gen (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tyv)", () => {
		assert.equal(p.parse("Эге дөс 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Э. д. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tyv)", () => {
		const samples = [
			"Эге дөс 1:1",
			"Э. д. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tyv)", () => {
		assert.equal(p.parse("Хосталыышкын 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Хост. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tyv)", () => {
		const samples = [
			"Хосталыышкын 1:1",
			"Хост. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tyv)", () => {
		assert.equal(p.parse("Левит 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лев. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tyv)", () => {
		const samples = [
			"Левит 1:1",
			"Лев. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tyv)", () => {
		assert.equal(p.parse("Саннар 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Сан. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tyv)", () => {
		const samples = [
			"Саннар 1:1",
			"Сан. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tyv)", () => {
		assert.equal(p.parse("Ыы-сыы 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ыы. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tyv)", () => {
		const samples = [
			"Ыы-сыы 1:1",
			"Ыы. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tyv)", () => {
		assert.equal(p.parse("Ажыдыышкын 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ажыд. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tyv)", () => {
		const samples = [
			"Ажыдыышкын 1:1",
			"Ажыд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tyv)", () => {
		assert.equal(p.parse("Ы. х. к. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tyv)", () => {
		const samples = [
			"Ы. х. к. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tyv)", () => {
		assert.equal(p.parse("Иисус 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Иис. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tyv)", () => {
		const samples = [
			"Иисус 1:1",
			"Иис. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tyv)", () => {
		assert.equal(p.parse("Баштыңчылар 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Башт. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tyv)", () => {
		const samples = [
			"Баштыңчылар 1:1",
			"Башт. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tyv)", () => {
		assert.equal(p.parse("Руф 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tyv)", () => {
		const samples = [
			"Руф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tyv)", () => {
		assert.equal(p.parse("Исайя 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Иса. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tyv)", () => {
		const samples = [
			"Исайя 1:1",
			"Иса. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tyv)", () => {
		assert.equal(p.parse("3 Хааннар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Хаан. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tyv)", () => {
		const samples = [
			"3 Хааннар 1:1",
			"3 Хаан. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tyv)", () => {
		assert.equal(p.parse("4 Хааннар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Хаан. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tyv)", () => {
		const samples = [
			"4 Хааннар 1:1",
			"4 Хаан. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tyv)", () => {
		assert.equal(p.parse("1 Хааннар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Хаан. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Хааннар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Хаан. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tyv)", () => {
		const samples = [
			"1 Хааннар 1:1",
			"1 Хаан. 1:1",
			"1. Хааннар 1:1",
			"1. Хаан. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tyv)", () => {
		assert.equal(p.parse("2 Хааннар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Хаан. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Хааннар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Хаан. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tyv)", () => {
		const samples = [
			"2 Хааннар 1:1",
			"2 Хаан. 1:1",
			"2. Хааннар 1:1",
			"2. Хаан. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tyv)", () => {
		assert.equal(p.parse("1 Чылдар 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Чыл. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Чылдар 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Чыл. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tyv)", () => {
		const samples = [
			"1 Чылдар 1:1",
			"1 Чыл. 1:1",
			"1. Чылдар 1:1",
			"1. Чыл. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tyv)", () => {
		assert.equal(p.parse("2 Чылдар 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Чыл. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Чылдар 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Чыл. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tyv)", () => {
		const samples = [
			"2 Чылдар 1:1",
			"2 Чыл. 1:1",
			"2. Чылдар 1:1",
			"2. Чыл. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tyv)", () => {
		assert.equal(p.parse("Эзра 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tyv)", () => {
		const samples = [
			"Эзра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tyv)", () => {
		assert.equal(p.parse("Неемия 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неем. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tyv)", () => {
		const samples = [
			"Неемия 1:1",
			"Неем. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tyv)", () => {
		assert.equal(p.parse("Эсфир 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эсф. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tyv)", () => {
		const samples = [
			"Эсфир 1:1",
			"Эсф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tyv)", () => {
		assert.equal(p.parse("Иов 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tyv)", () => {
		const samples = [
			"Иов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tyv)", () => {
		assert.equal(p.parse("Ыд. ыр. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ырлар 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tyv)", () => {
		const samples = [
			"Ыд. ыр. 1:1",
			"Ырлар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tyv)", () => {
		assert.equal(p.parse("Чугаалар 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("У. ч. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tyv)", () => {
		const samples = [
			"Чугаалар 1:1",
			"У. ч. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tyv)", () => {
		assert.equal(p.parse("Экклесиаст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Эккл. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tyv)", () => {
		const samples = [
			"Экклесиаст 1:1",
			"Эккл. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tyv)", () => {
		assert.equal(p.parse("Сол. ыр. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ыры 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tyv)", () => {
		const samples = [
			"Сол. ыр. 1:1",
			"Ыры 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tyv)", () => {
		assert.equal(p.parse("Иеремия 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Иер. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tyv)", () => {
		const samples = [
			"Иеремия 1:1",
			"Иер. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tyv)", () => {
		assert.equal(p.parse("Иезекиил 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Иез. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tyv)", () => {
		const samples = [
			"Иезекиил 1:1",
			"Иез. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tyv)", () => {
		assert.equal(p.parse("Даниил 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tyv)", () => {
		const samples = [
			"Даниил 1:1",
			"Дан. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tyv)", () => {
		assert.equal(p.parse("Осия 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ос. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tyv)", () => {
		const samples = [
			"Осия 1:1",
			"Ос. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tyv)", () => {
		assert.equal(p.parse("Иоил 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tyv)", () => {
		const samples = [
			"Иоил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tyv)", () => {
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ам. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tyv)", () => {
		const samples = [
			"Амос 1:1",
			"Ам. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tyv)", () => {
		assert.equal(p.parse("Авдий 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авд. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tyv)", () => {
		const samples = [
			"Авдий 1:1",
			"Авд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tyv)", () => {
		assert.equal(p.parse("Иона 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tyv)", () => {
		const samples = [
			"Иона 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tyv)", () => {
		assert.equal(p.parse("Михей 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мих. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tyv)", () => {
		const samples = [
			"Михей 1:1",
			"Мих. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tyv)", () => {
		assert.equal(p.parse("Наум 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tyv)", () => {
		const samples = [
			"Наум 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tyv)", () => {
		assert.equal(p.parse("Аввакум 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авв. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tyv)", () => {
		const samples = [
			"Аввакум 1:1",
			"Авв. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tyv)", () => {
		assert.equal(p.parse("Софония 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Соф. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tyv)", () => {
		const samples = [
			"Софония 1:1",
			"Соф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tyv)", () => {
		assert.equal(p.parse("Аггей 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Агг. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tyv)", () => {
		const samples = [
			"Аггей 1:1",
			"Агг. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tyv)", () => {
		assert.equal(p.parse("Захария 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зах. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tyv)", () => {
		const samples = [
			"Захария 1:1",
			"Зах. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tyv)", () => {
		assert.equal(p.parse("Малахия 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tyv)", () => {
		const samples = [
			"Малахия 1:1",
			"Мал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tyv)", () => {
		assert.equal(p.parse("Матфей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мф. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tyv)", () => {
		const samples = [
			"Матфей 1:1",
			"Мф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tyv)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tyv)", () => {
		const samples = [
			"Марк 1:1",
			"Мк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tyv)", () => {
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tyv)", () => {
		const samples = [
			"Лука 1:1",
			"Лк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tyv)", () => {
		assert.equal(p.parse("1 Иоанн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ин. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Иоанн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ин. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tyv)", () => {
		const samples = [
			"1 Иоанн 1:1",
			"1 Ин. 1:1",
			"1. Иоанн 1:1",
			"1. Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tyv)", () => {
		assert.equal(p.parse("2 Иоанн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ин. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Иоанн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ин. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tyv)", () => {
		const samples = [
			"2 Иоанн 1:1",
			"2 Ин. 1:1",
			"2. Иоанн 1:1",
			"2. Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tyv)", () => {
		assert.equal(p.parse("3 Иоанн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ин. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Иоанн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ин. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tyv)", () => {
		const samples = [
			"3 Иоанн 1:1",
			"3 Ин. 1:1",
			"3. Иоанн 1:1",
			"3. Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tyv)", () => {
		assert.equal(p.parse("Иоанн 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ин. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tyv)", () => {
		const samples = [
			"Иоанн 1:1",
			"Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tyv)", () => {
		assert.equal(p.parse("Ажыл-чорудулга 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Аж.-ч. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tyv)", () => {
		const samples = [
			"Ажыл-чорудулга 1:1",
			"Аж.-ч. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tyv)", () => {
		assert.equal(p.parse("Римчилерге 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tyv)", () => {
		const samples = [
			"Римчилерге 1:1",
			"Рим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tyv)", () => {
		assert.equal(p.parse("1 Коринфичилерге 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Кор. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфичилерге 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tyv)", () => {
		const samples = [
			"1 Коринфичилерге 1:1",
			"1 Кор. 1:1",
			"1. Коринфичилерге 1:1",
			"1. Кор. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tyv)", () => {
		assert.equal(p.parse("2 Коринфичилерге 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Кор. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфичилерге 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tyv)", () => {
		const samples = [
			"2 Коринфичилерге 1:1",
			"2 Кор. 1:1",
			"2. Коринфичилерге 1:1",
			"2. Кор. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tyv)", () => {
		assert.equal(p.parse("Колосчуларга 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tyv)", () => {
		const samples = [
			"Колосчуларга 1:1",
			"Кол. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tyv)", () => {
		assert.equal(p.parse("Галатчыларга 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tyv)", () => {
		const samples = [
			"Галатчыларга 1:1",
			"Гал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tyv)", () => {
		assert.equal(p.parse("Эфесчилерге 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tyv)", () => {
		const samples = [
			"Эфесчилерге 1:1",
			"Эф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tyv)", () => {
		assert.equal(p.parse("Филипчилерге 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tyv)", () => {
		const samples = [
			"Филипчилерге 1:1",
			"Флп. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tyv)", () => {
		assert.equal(p.parse("1 Фессалоникчилерге 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Фес. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фессалоникчилерге 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фес. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tyv)", () => {
		const samples = [
			"1 Фессалоникчилерге 1:1",
			"1 Фес. 1:1",
			"1. Фессалоникчилерге 1:1",
			"1. Фес. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tyv)", () => {
		assert.equal(p.parse("2 Фессалоникчилерге 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Фес. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фессалоникчилерге 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фес. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tyv)", () => {
		const samples = [
			"2 Фессалоникчилерге 1:1",
			"2 Фес. 1:1",
			"2. Фессалоникчилерге 1:1",
			"2. Фес. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tyv)", () => {
		assert.equal(p.parse("1 Тимофейге 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тим. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофейге 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tyv)", () => {
		const samples = [
			"1 Тимофейге 1:1",
			"1 Тим. 1:1",
			"1. Тимофейге 1:1",
			"1. Тим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tyv)", () => {
		assert.equal(p.parse("2 Тимофейге 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тим. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофейге 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tyv)", () => {
		const samples = [
			"2 Тимофейге 1:1",
			"2 Тим. 1:1",
			"2. Тимофейге 1:1",
			"2. Тим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tyv)", () => {
		assert.equal(p.parse("Титке 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tyv)", () => {
		const samples = [
			"Титке 1:1",
			"Тит. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tyv)", () => {
		assert.equal(p.parse("Филимонга 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tyv)", () => {
		const samples = [
			"Филимонга 1:1",
			"Флм. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tyv)", () => {
		assert.equal(p.parse("Еврейлерге 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tyv)", () => {
		const samples = [
			"Еврейлерге 1:1",
			"Евр. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tyv)", () => {
		assert.equal(p.parse("Иаков 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Иак. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tyv)", () => {
		const samples = [
			"Иаков 1:1",
			"Иак. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tyv)", () => {
		assert.equal(p.parse("1 Пет. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Пётр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пет. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пётр 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tyv)", () => {
		const samples = [
			"1 Пет. 1:1",
			"1 Пётр 1:1",
			"1. Пет. 1:1",
			"1. Пётр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tyv)", () => {
		assert.equal(p.parse("2 Пет. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Пётр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пет. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пётр 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tyv)", () => {
		const samples = [
			"2 Пет. 1:1",
			"2 Пётр 1:1",
			"2. Пет. 1:1",
			"2. Пётр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tyv)", () => {
		assert.equal(p.parse("Иуда 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tyv)", () => {
		const samples = [
			"Иуда 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tyv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tyv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Иоанн - 3 Иоанн").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Иоанн – 3 Иоанн").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Иоанн — 3 Иоанн").osis(), "1John.1-3John.1");
	});
});
