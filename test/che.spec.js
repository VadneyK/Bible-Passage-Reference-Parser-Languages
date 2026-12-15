import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/che.js";

describe("Localized book Gen (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (che)", () => {
		assert.equal(p.parse("Доладалар 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Дол 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (che)", () => {
		const samples = [
			"Доладалар 1:1",
			"Дол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (che)", () => {
		assert.equal(p.parse("Арадаккхар 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ара 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (che)", () => {
		const samples = [
			"Арадаккхар 1:1",
			"Ара 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (che)", () => {
		assert.equal(p.parse("Ӏамалъяр 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ӏам 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (che)", () => {
		const samples = [
			"Ӏамалъяр 1:1",
			"Ӏам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (che)", () => {
		assert.equal(p.parse("Лелар 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Лел 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (che)", () => {
		const samples = [
			"Лелар 1:1",
			"Лел 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (che)", () => {
		assert.equal(p.parse("Тийжамаш 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Тийж 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (che)", () => {
		const samples = [
			"Тийжамаш 1:1",
			"Тийж 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (che)", () => {
		assert.equal(p.parse("Довзийтинарг 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Довз 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (che)", () => {
		const samples = [
			"Довзийтинарг 1:1",
			"Довз 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (che)", () => {
		assert.equal(p.parse("Карлабаьккхинарг 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Кар 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (che)", () => {
		const samples = [
			"Карлабаьккхинарг 1:1",
			"Кар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (che)", () => {
		assert.equal(p.parse("ЮшаӀ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Юш 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (che)", () => {
		const samples = [
			"ЮшаӀ 1:1",
			"Юш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (che)", () => {
		assert.equal(p.parse("Куьйгалхой 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Куьйг 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (che)", () => {
		const samples = [
			"Куьйгалхой 1:1",
			"Куьйг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (che)", () => {
		assert.equal(p.parse("Рути 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (che)", () => {
		const samples = [
			"Рути 1:1",
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (che)", () => {
		assert.equal(p.parse("ЕшаӀ-ЯхӀу 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Еш 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (che)", () => {
		const samples = [
			"ЕшаӀ-ЯхӀу 1:1",
			"Еш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (che)", () => {
		assert.equal(p.parse("Шамъал 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Шам 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (che)", () => {
		const samples = [
			"Шамъал 1:1",
			"Шам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (che)", () => {
		assert.equal(p.parse("Дауд 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Дад 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (che)", () => {
		const samples = [
			"Дауд 1:1",
			"Дад 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (che)", () => {
		assert.equal(p.parse("Сулим 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Сул 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (che)", () => {
		const samples = [
			"Сулим 1:1",
			"Сул 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (che)", () => {
		assert.equal(p.parse("Тӏаьххьарнаш 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Тӏаьххь 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (che)", () => {
		const samples = [
			"Тӏаьххьарнаш 1:1",
			"Тӏаьххь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (che)", () => {
		assert.equal(p.parse("1 Шерашкахь 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ше 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Шерашкахь 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ше 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (che)", () => {
		const samples = [
			"1 Шерашкахь 1:1",
			"1 Ше 1:1",
			"1. Шерашкахь 1:1",
			"1. Ше 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (che)", () => {
		assert.equal(p.parse("2 Шерашкахь 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ше 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Шерашкахь 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ше 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (che)", () => {
		const samples = [
			"2 Шерашкахь 1:1",
			"2 Ше 1:1",
			"2. Шерашкахь 1:1",
			"2. Ше 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (che)", () => {
		assert.equal(p.parse("Ӏезар 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (che)", () => {
		const samples = [
			"Ӏезар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (che)", () => {
		assert.equal(p.parse("Нахьми-ЯхӀу 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нахь 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (che)", () => {
		const samples = [
			"Нахьми-ЯхӀу 1:1",
			"Нахь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (che)", () => {
		assert.equal(p.parse("Эсират 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эси 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (che)", () => {
		const samples = [
			"Эсират 1:1",
			"Эси 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (che)", () => {
		assert.equal(p.parse("Аюб 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (che)", () => {
		const samples = [
			"Аюб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (che)", () => {
		assert.equal(p.parse("Забур 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Заб 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (che)", () => {
		const samples = [
			"Забур 1:1",
			"Заб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (che)", () => {
		assert.equal(p.parse("Кицанаш 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Киц 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (che)", () => {
		const samples = [
			"Кицанаш 1:1",
			"Киц 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (che)", () => {
		assert.equal(p.parse("Устаз 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Уст 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (che)", () => {
		const samples = [
			"Устаз 1:1",
			"Уст 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (che)", () => {
		assert.equal(p.parse("Илли 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (che)", () => {
		const samples = [
			"Илли 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (che)", () => {
		assert.equal(p.parse("Ярми-ЯхӀу 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ярм 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (che)", () => {
		const samples = [
			"Ярми-ЯхӀу 1:1",
			"Ярм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (che)", () => {
		assert.equal(p.parse("Яхьазкхиал 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Яхь 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (che)", () => {
		const samples = [
			"Яхьазкхиал 1:1",
			"Яхь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (che)", () => {
		assert.equal(p.parse("Даниал 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (che)", () => {
		const samples = [
			"Даниал 1:1",
			"Дан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (che)", () => {
		assert.equal(p.parse("Хӏушаӏ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Хӏуш 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (che)", () => {
		const samples = [
			"Хӏушаӏ 1:1",
			"Хӏуш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (che)", () => {
		assert.equal(p.parse("Юал 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (che)", () => {
		const samples = [
			"Юал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (che)", () => {
		assert.equal(p.parse("Ӏамос 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (che)", () => {
		const samples = [
			"Ӏамос 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (che)", () => {
		assert.equal(p.parse("Ӏабди-ЯхӀу 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ӏаб 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (che)", () => {
		const samples = [
			"Ӏабди-ЯхӀу 1:1",
			"Ӏаб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (che)", () => {
		assert.equal(p.parse("Юнус 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Юн 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (che)", () => {
		const samples = [
			"Юнус 1:1",
			"Юн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (che)", () => {
		assert.equal(p.parse("Мика-ЯхӀу 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мик 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (che)", () => {
		const samples = [
			"Мика-ЯхӀу 1:1",
			"Мик 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (che)", () => {
		assert.equal(p.parse("Нахьум 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (che)", () => {
		const samples = [
			"Нахьум 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (che)", () => {
		assert.equal(p.parse("Хьабукъа 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Хьаб 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (che)", () => {
		const samples = [
			"Хьабукъа 1:1",
			"Хьаб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (che)", () => {
		assert.equal(p.parse("Цапни-ЯхӀу 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Цап 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (che)", () => {
		const samples = [
			"Цапни-ЯхӀу 1:1",
			"Цап 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (che)", () => {
		assert.equal(p.parse("Хьагай 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Хьаг 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (che)", () => {
		const samples = [
			"Хьагай 1:1",
			"Хьаг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (che)", () => {
		assert.equal(p.parse("Закри-ЯхӀу 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зак 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (che)", () => {
		const samples = [
			"Закри-ЯхӀу 1:1",
			"Зак 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (che)", () => {
		assert.equal(p.parse("Малъаки 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (che)", () => {
		const samples = [
			"Малъаки 1:1",
			"Мал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (che)", () => {
		assert.equal(p.parse("Маттай 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мат 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (che)", () => {
		const samples = [
			"Маттай 1:1",
			"Мат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (che)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мрк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (che)", () => {
		const samples = [
			"Марк 1:1",
			"Мрк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (che)", () => {
		assert.equal(p.parse("Лака 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лак 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (che)", () => {
		const samples = [
			"Лака 1:1",
			"Лак 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (che)", () => {
		assert.equal(p.parse("1 Яхьъяс 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Я 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Яхьъяс 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Я 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (che)", () => {
		const samples = [
			"1 Яхьъяс 1:1",
			"1 Я 1:1",
			"1. Яхьъяс 1:1",
			"1. Я 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (che)", () => {
		assert.equal(p.parse("2 Яхьъяс 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Я 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Яхьъяс 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Я 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (che)", () => {
		const samples = [
			"2 Яхьъяс 1:1",
			"2 Я 1:1",
			"2. Яхьъяс 1:1",
			"2. Я 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (che)", () => {
		assert.equal(p.parse("3 Яхьъяс 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Я 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Яхьъяс 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Я 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (che)", () => {
		const samples = [
			"3 Яхьъяс 1:1",
			"3 Я 1:1",
			"3. Яхьъяс 1:1",
			"3. Я 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (che)", () => {
		assert.equal(p.parse("Яхьъя 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Яй 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (che)", () => {
		const samples = [
			"Яхьъя 1:1",
			"Яй 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (che)", () => {
		assert.equal(p.parse("Векалийн 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Век 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (che)", () => {
		const samples = [
			"Векалийн 1:1",
			"Век 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (che)", () => {
		assert.equal(p.parse("Римхошка 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (che)", () => {
		const samples = [
			"Римхошка 1:1",
			"Рим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (che)", () => {
		assert.equal(p.parse("1 Коринтхошка 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ко 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринтхошка 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ко 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (che)", () => {
		const samples = [
			"1 Коринтхошка 1:1",
			"1 Ко 1:1",
			"1. Коринтхошка 1:1",
			"1. Ко 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (che)", () => {
		assert.equal(p.parse("2 Коринтхошка 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ко 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринтхошка 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ко 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (che)", () => {
		const samples = [
			"2 Коринтхошка 1:1",
			"2 Ко 1:1",
			"2. Коринтхошка 1:1",
			"2. Ко 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (che)", () => {
		assert.equal(p.parse("Ковлусихошка 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ков 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (che)", () => {
		const samples = [
			"Ковлусихошка 1:1",
			"Ков 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (che)", () => {
		assert.equal(p.parse("Галатахошка 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (che)", () => {
		const samples = [
			"Галатахошка 1:1",
			"Гал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (che)", () => {
		assert.equal(p.parse("Эпасхошка 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эпа 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (che)", () => {
		const samples = [
			"Эпасхошка 1:1",
			"Эпа 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (che)", () => {
		assert.equal(p.parse("Пилапхошка 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Пил 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (che)", () => {
		const samples = [
			"Пилапхошка 1:1",
			"Пил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (che)", () => {
		assert.equal(p.parse("1 Тассалникахошка 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Та 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Тассалникахошка 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Та 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (che)", () => {
		const samples = [
			"1 Тассалникахошка 1:1",
			"1 Та 1:1",
			"1. Тассалникахошка 1:1",
			"1. Та 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (che)", () => {
		assert.equal(p.parse("2 Тассалникахошка 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Та 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Тассалникахошка 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Та 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (che)", () => {
		const samples = [
			"2 Тассалникахошка 1:1",
			"2 Та 1:1",
			"2. Тассалникахошка 1:1",
			"2. Та 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (che)", () => {
		assert.equal(p.parse("1 Тимапига 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ти 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимапига 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ти 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (che)", () => {
		const samples = [
			"1 Тимапига 1:1",
			"1 Ти 1:1",
			"1. Тимапига 1:1",
			"1. Ти 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (che)", () => {
		assert.equal(p.parse("2 Тимапига 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ти 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимапига 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ти 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (che)", () => {
		const samples = [
			"2 Тимапига 1:1",
			"2 Ти 1:1",
			"2. Тимапига 1:1",
			"2. Ти 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (che)", () => {
		assert.equal(p.parse("Тите 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (che)", () => {
		const samples = [
			"Тите 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (che)", () => {
		assert.equal(p.parse("Пхьалмане 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Пхьал 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (che)", () => {
		const samples = [
			"Пхьалмане 1:1",
			"Пхьал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (che)", () => {
		assert.equal(p.parse("Ӏебархошка 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ӏеб 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (che)", () => {
		const samples = [
			"Ӏебархошка 1:1",
			"Ӏеб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (che)", () => {
		assert.equal(p.parse("Якъуба 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Якъ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (che)", () => {
		const samples = [
			"Якъуба 1:1",
			"Якъ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (che)", () => {
		assert.equal(p.parse("1 Кипин 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Ки 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Кипин 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Ки 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (che)", () => {
		const samples = [
			"1 Кипин 1:1",
			"1 Ки 1:1",
			"1. Кипин 1:1",
			"1. Ки 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (che)", () => {
		assert.equal(p.parse("2 Кипин 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Ки 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Кипин 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Ки 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (che)", () => {
		const samples = [
			"2 Кипин 1:1",
			"2 Ки 1:1",
			"2. Кипин 1:1",
			"2. Ки 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (che)", () => {
		assert.equal(p.parse("ЯхӀуда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ЯхӀ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (che)", () => {
		const samples = [
			"ЯхӀуда 1:1",
			"ЯхӀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (che)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (che)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Яхьъяс - 3 Яхьъяс").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Яхьъяс – 3 Яхьъяс").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Яхьъяс — 3 Яхьъяс").osis(), "1John.1-3John.1");
	});
});
