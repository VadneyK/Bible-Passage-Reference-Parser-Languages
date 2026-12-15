import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/khk.js";

describe("Localized book Gen (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (khk)", () => {
		assert.equal(p.parse("Эхлэл 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Эх 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (khk)", () => {
		const samples = [
			"Эхлэл 1:1",
			"Эх 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (khk)", () => {
		assert.equal(p.parse("Египетээс Гарсан Нь 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Гэтлэл 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Гэт 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ег 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (khk)", () => {
		const samples = [
			"Египетээс Гарсан Нь 1:1",
			"Гэтлэл 1:1",
			"Гэт 1:1",
			"Ег 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (khk)", () => {
		assert.equal(p.parse("Левит 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Леви 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лев 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ле 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (khk)", () => {
		const samples = [
			"Левит 1:1",
			"Леви 1:1",
			"Лев 1:1",
			"Ле 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (khk)", () => {
		assert.equal(p.parse("Тооллого 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Тоо 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("То 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (khk)", () => {
		const samples = [
			"Тооллого 1:1",
			"Тоо 1:1",
			"То 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (khk)", () => {
		assert.equal(p.parse("Гашуудал 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Гаш 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (khk)", () => {
		const samples = [
			"Гашуудал 1:1",
			"Гаш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (khk)", () => {
		assert.equal(p.parse("Илчлэлт 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Илчлэл 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Илч 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (khk)", () => {
		const samples = [
			"Илчлэлт 1:1",
			"Илчлэл 1:1",
			"Илч 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (khk)", () => {
		assert.equal(p.parse("Дэд хууль 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Дх 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (khk)", () => {
		const samples = [
			"Дэд хууль 1:1",
			"Дх 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (khk)", () => {
		assert.equal(p.parse("Иошуа 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Иош 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (khk)", () => {
		const samples = [
			"Иошуа 1:1",
			"Иош 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (khk)", () => {
		assert.equal(p.parse("Шүүгчид 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Шүү 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Шү 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (khk)", () => {
		const samples = [
			"Шүүгчид 1:1",
			"Шүү 1:1",
			"Шү 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (khk)", () => {
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (khk)", () => {
		const samples = [
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (khk)", () => {
		assert.equal(p.parse("Исаиа 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Иса 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (khk)", () => {
		const samples = [
			"Исаиа 1:1",
			"Иса 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (khk)", () => {
		assert.equal(p.parse("1 Самуел 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Самуел 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Самуел 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1См 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (khk)", () => {
		const samples = [
			"1 Самуел 1:1",
			"1. Самуел 1:1",
			"1Самуел 1:1",
			"1См 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (khk)", () => {
		assert.equal(p.parse("2 Самуел 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Самуел 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Самуел 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2См 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (khk)", () => {
		const samples = [
			"2 Самуел 1:1",
			"2. Самуел 1:1",
			"2Самуел 1:1",
			"2См 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (khk)", () => {
		assert.equal(p.parse("Хаадын Дээд 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Хаад 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Ха 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (khk)", () => {
		const samples = [
			"Хаадын Дээд 1:1",
			"1Хаад 1:1",
			"1Ха 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (khk)", () => {
		assert.equal(p.parse("Хаадын Дэд 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Хаад 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Ха 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (khk)", () => {
		const samples = [
			"Хаадын Дэд 1:1",
			"2Хаад 1:1",
			"2Ха 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (khk)", () => {
		assert.equal(p.parse("Шастирын Дээд 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Шастир 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Шс 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (khk)", () => {
		const samples = [
			"Шастирын Дээд 1:1",
			"1Шастир 1:1",
			"1Шс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (khk)", () => {
		assert.equal(p.parse("Шастирын Дэд 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Шастир 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Шс 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (khk)", () => {
		const samples = [
			"Шастирын Дэд 1:1",
			"2Шастир 1:1",
			"2Шс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (khk)", () => {
		assert.equal(p.parse("Езра 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езр 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (khk)", () => {
		const samples = [
			"Езра 1:1",
			"Езр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (khk)", () => {
		assert.equal(p.parse("Нехемиа 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нех 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (khk)", () => {
		const samples = [
			"Нехемиа 1:1",
			"Нех 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (khk)", () => {
		assert.equal(p.parse("Естер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ест 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (khk)", () => {
		const samples = [
			"Естер 1:1",
			"Ест 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (khk)", () => {
		assert.equal(p.parse("Иов 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (khk)", () => {
		const samples = [
			"Иов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (khk)", () => {
		assert.equal(p.parse("Дуулал 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Дуу 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (khk)", () => {
		const samples = [
			"Дуулал 1:1",
			"Дуу 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (khk)", () => {
		assert.equal(p.parse("Сургаалт үгс 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Сур 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (khk)", () => {
		const samples = [
			"Сургаалт үгс 1:1",
			"Сур 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (khk)", () => {
		assert.equal(p.parse("Номлогчийн үгс 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ном 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (khk)", () => {
		const samples = [
			"Номлогчийн үгс 1:1",
			"Ном 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (khk)", () => {
		assert.equal(p.parse("Соломоны дуун 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Сд 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (khk)", () => {
		const samples = [
			"Соломоны дуун 1:1",
			"Сд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (khk)", () => {
		assert.equal(p.parse("Иеремиа 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Иер 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (khk)", () => {
		const samples = [
			"Иеремиа 1:1",
			"Иер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (khk)", () => {
		assert.equal(p.parse("Езекиел 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езк 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (khk)", () => {
		const samples = [
			"Езекиел 1:1",
			"Езк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (khk)", () => {
		assert.equal(p.parse("Даниел 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (khk)", () => {
		const samples = [
			"Даниел 1:1",
			"Дан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (khk)", () => {
		assert.equal(p.parse("Хосеа 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Хос 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (khk)", () => {
		const samples = [
			"Хосеа 1:1",
			"Хос 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (khk)", () => {
		assert.equal(p.parse("Иоел 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Иое 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (khk)", () => {
		const samples = [
			"Иоел 1:1",
			"Иое 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (khk)", () => {
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амо 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (khk)", () => {
		const samples = [
			"Амос 1:1",
			"Амо 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (khk)", () => {
		assert.equal(p.parse("Обадиа 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Оба 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (khk)", () => {
		const samples = [
			"Обадиа 1:1",
			"Оба 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (khk)", () => {
		assert.equal(p.parse("Иона 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ион 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (khk)", () => {
		const samples = [
			"Иона 1:1",
			"Ион 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (khk)", () => {
		assert.equal(p.parse("Мика 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мик 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (khk)", () => {
		const samples = [
			"Мика 1:1",
			"Мик 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (khk)", () => {
		assert.equal(p.parse("Нахум 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Нах 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (khk)", () => {
		const samples = [
			"Нахум 1:1",
			"Нах 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (khk)", () => {
		assert.equal(p.parse("Хабаккук 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Хаб 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (khk)", () => {
		const samples = [
			"Хабаккук 1:1",
			"Хаб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (khk)", () => {
		assert.equal(p.parse("Зефаниа 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Зеф 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (khk)", () => {
		const samples = [
			"Зефаниа 1:1",
			"Зеф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (khk)", () => {
		assert.equal(p.parse("Хаггаи 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Хаг 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (khk)", () => {
		const samples = [
			"Хаггаи 1:1",
			"Хаг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (khk)", () => {
		assert.equal(p.parse("Зехариа 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зех 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (khk)", () => {
		const samples = [
			"Зехариа 1:1",
			"Зех 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (khk)", () => {
		assert.equal(p.parse("Малахи 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (khk)", () => {
		const samples = [
			"Малахи 1:1",
			"Мал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (khk)", () => {
		assert.equal(p.parse("Матай 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мт 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (khk)", () => {
		const samples = [
			"Матай 1:1",
			"Мт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (khk)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (khk)", () => {
		const samples = [
			"Марк 1:1",
			"Мк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (khk)", () => {
		assert.equal(p.parse("Лук 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (khk)", () => {
		const samples = [
			"Лук 1:1",
			"Лк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (khk)", () => {
		assert.equal(p.parse("1Иохан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Ио 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Иохан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Иохан 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (khk)", () => {
		const samples = [
			"1Иохан 1:1",
			"1Ио 1:1",
			"1 Иохан 1:1",
			"1. Иохан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (khk)", () => {
		assert.equal(p.parse("2Иохан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Ио 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Иохан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Иохан 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (khk)", () => {
		const samples = [
			"2Иохан 1:1",
			"2Ио 1:1",
			"2 Иохан 1:1",
			"2. Иохан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (khk)", () => {
		assert.equal(p.parse("3 Иохан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Иохан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ио 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (khk)", () => {
		const samples = [
			"3 Иохан 1:1",
			"3Иохан 1:1",
			"3Ио 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (khk)", () => {
		assert.equal(p.parse("Иохан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Иох 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (khk)", () => {
		const samples = [
			"Иохан 1:1",
			"Иох 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (khk)", () => {
		assert.equal(p.parse("Үйлс 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Үйл 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (khk)", () => {
		const samples = [
			"Үйлс 1:1",
			"Үйл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (khk)", () => {
		assert.equal(p.parse("Ром 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (khk)", () => {
		const samples = [
			"Ром 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (khk)", () => {
		assert.equal(p.parse("1 Коринт 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринт 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Коринт 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ко 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (khk)", () => {
		const samples = [
			"1 Коринт 1:1",
			"1. Коринт 1:1",
			"1Коринт 1:1",
			"1Ко 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (khk)", () => {
		assert.equal(p.parse("2 Коринт 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринт 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Коринт 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ко 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (khk)", () => {
		const samples = [
			"2 Коринт 1:1",
			"2. Коринт 1:1",
			"2Коринт 1:1",
			"2Ко 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (khk)", () => {
		assert.equal(p.parse("Колоссай 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (khk)", () => {
		const samples = [
			"Колоссай 1:1",
			"Кол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (khk)", () => {
		assert.equal(p.parse("Галат 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (khk)", () => {
		const samples = [
			"Галат 1:1",
			"Гал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (khk)", () => {
		assert.equal(p.parse("Ефес 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Еф 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (khk)", () => {
		const samples = [
			"Ефес 1:1",
			"Еф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (khk)", () => {
		assert.equal(p.parse("Филиппой 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Фил 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (khk)", () => {
		const samples = [
			"Филиппой 1:1",
			"Фил 1:1",
			"Флп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (khk)", () => {
		assert.equal(p.parse("1 Тесалоник 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Тесалоник 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Тесалоник 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Тс 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (khk)", () => {
		const samples = [
			"1 Тесалоник 1:1",
			"1. Тесалоник 1:1",
			"1Тесалоник 1:1",
			"1Тс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (khk)", () => {
		assert.equal(p.parse("2 Тесалоник 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Тесалоник 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Тесалоник 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Тс 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (khk)", () => {
		const samples = [
			"2 Тесалоник 1:1",
			"2. Тесалоник 1:1",
			"2Тесалоник 1:1",
			"2Тс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (khk)", () => {
		assert.equal(p.parse("1 Тимот 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимот 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Тимот 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Тм 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (khk)", () => {
		const samples = [
			"1 Тимот 1:1",
			"1. Тимот 1:1",
			"1Тимот 1:1",
			"1Тм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (khk)", () => {
		assert.equal(p.parse("2 Тимот 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимот 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Тимот 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Тм 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (khk)", () => {
		const samples = [
			"2 Тимот 1:1",
			"2. Тимот 1:1",
			"2Тимот 1:1",
			"2Тм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (khk)", () => {
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (khk)", () => {
		const samples = [
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (khk)", () => {
		assert.equal(p.parse("Филемон 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (khk)", () => {
		const samples = [
			"Филемон 1:1",
			"Флм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (khk)", () => {
		assert.equal(p.parse("Еврей 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (khk)", () => {
		const samples = [
			"Еврей 1:1",
			"Евр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (khk)", () => {
		assert.equal(p.parse("Иаков 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Иак 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (khk)", () => {
		const samples = [
			"Иаков 1:1",
			"Иак 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (khk)", () => {
		assert.equal(p.parse("1 Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Пт 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (khk)", () => {
		const samples = [
			"1 Петр 1:1",
			"1. Петр 1:1",
			"1Петр 1:1",
			"1Пт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (khk)", () => {
		assert.equal(p.parse("2 Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Пт 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (khk)", () => {
		const samples = [
			"2 Петр 1:1",
			"2. Петр 1:1",
			"2Петр 1:1",
			"2Пт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (khk)", () => {
		assert.equal(p.parse("Иуда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуд 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (khk)", () => {
		const samples = [
			"Иуда 1:1",
			"Иуд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (khk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (khk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Иохан - 3 Иохан").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Иохан – 3 Иохан").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Иохан — 3 Иохан").osis(), "1John.1-3John.1");
	});
});
