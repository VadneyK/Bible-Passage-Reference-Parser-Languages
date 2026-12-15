import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kbd.js";

describe("Localized book Gen (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kbd)", () => {
		assert.equal(p.parse("1 Мусэ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kbd)", () => {
		const samples = [
			"1 Мусэ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kbd)", () => {
		assert.equal(p.parse("Апокалипсис 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Апок. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kbd)", () => {
		const samples = [
			"Апокалипсис 1:1",
			"Апок. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kbd)", () => {
		assert.equal(p.parse("Руфэ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kbd)", () => {
		const samples = [
			"Руфэ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kbd)", () => {
		assert.equal(p.parse("Сэфирэт и тхылъ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Сэфирэт 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kbd)", () => {
		const samples = [
			"Сэфирэт и тхылъ 1:1",
			"Сэфирэт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kbd)", () => {
		assert.equal(p.parse("Уэрэд 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kbd)", () => {
		const samples = [
			"Уэрэд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kbd)", () => {
		assert.equal(p.parse("Гъэсэпэтхыдэхэр 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Гъэс. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kbd)", () => {
		const samples = [
			"Гъэсэпэтхыдэхэр 1:1",
			"Гъэс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kbd)", () => {
		assert.equal(p.parse("ДжакӀуэ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kbd)", () => {
		const samples = [
			"ДжакӀуэ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kbd)", () => {
		assert.equal(p.parse("Данил 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kbd)", () => {
		const samples = [
			"Данил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kbd)", () => {
		assert.equal(p.parse("Инус 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kbd)", () => {
		const samples = [
			"Инус 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kbd)", () => {
		assert.equal(p.parse("Маттэ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мт. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kbd)", () => {
		const samples = [
			"Маттэ 1:1",
			"Мт. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kbd)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kbd)", () => {
		const samples = [
			"Марк 1:1",
			"Мк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kbd)", () => {
		assert.equal(p.parse("Лукас 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kbd)", () => {
		const samples = [
			"Лукас 1:1",
			"Лука 1:1",
			"Лк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kbd)", () => {
		assert.equal(p.parse("Апостол Иуан и япэ тхылъ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ин. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ин. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kbd)", () => {
		const samples = [
			"Апостол Иуан и япэ тхылъ 1:1",
			"1 Ин. 1:1",
			"1. Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kbd)", () => {
		assert.equal(p.parse("Апостол Иуан и етӀуанэ тхылъ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ин. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ин. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kbd)", () => {
		const samples = [
			"Апостол Иуан и етӀуанэ тхылъ 1:1",
			"2 Ин. 1:1",
			"2. Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kbd)", () => {
		assert.equal(p.parse("Апостол Петр и ещанэ тхылъ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ин. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kbd)", () => {
		const samples = [
			"Апостол Петр и ещанэ тхылъ 1:1",
			"3 Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kbd)", () => {
		assert.equal(p.parse("Иуан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ин. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kbd)", () => {
		const samples = [
			"Иуан 1:1",
			"Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kbd)", () => {
		assert.equal(p.parse("Апостол. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Апост. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kbd)", () => {
		const samples = [
			"Апостол. 1:1",
			"Апост. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kbd)", () => {
		assert.equal(p.parse("Фӏэщхъуныгъэ яӀэу Рим къалэм дэсхэм апостол Паул яхуитха тхылъ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kbd)", () => {
		const samples = [
			"Фӏэщхъуныгъэ яӀэу Рим къалэм дэсхэм апостол Паул яхуитха тхылъ 1:1",
			"Рим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kbd)", () => {
		assert.equal(p.parse("1 Кор. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kbd)", () => {
		const samples = [
			"1 Кор. 1:1",
			"1. Кор. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kbd)", () => {
		assert.equal(p.parse("2 Кор. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kbd)", () => {
		const samples = [
			"2 Кор. 1:1",
			"2. Кор. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kbd)", () => {
		assert.equal(p.parse("Фӏэщхъуныгъэ яӀэу Колоссэ къалэм дэсхэм апостол Паул яхуитха тхылъ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kbd)", () => {
		const samples = [
			"Фӏэщхъуныгъэ яӀэу Колоссэ къалэм дэсхэм апостол Паул яхуитха тхылъ 1:1",
			"Кол. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kbd)", () => {
		assert.equal(p.parse("Фӏэщхъуныгъэ яӀэу Галатие хэкум исхэм апостол Паул яхуитха тхылъ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kbd)", () => {
		const samples = [
			"Фӏэщхъуныгъэ яӀэу Галатие хэкум исхэм апостол Паул яхуитха тхылъ 1:1",
			"Гал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kbd)", () => {
		assert.equal(p.parse("Фӏэщхъуныгъэ яӀэу Ефес къалэм дэсхэм апостол Паул яхуитха тхылъ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Еф. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kbd)", () => {
		const samples = [
			"Фӏэщхъуныгъэ яӀэу Ефес къалэм дэсхэм апостол Паул яхуитха тхылъ 1:1",
			"Еф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kbd)", () => {
		assert.equal(p.parse("Фӏэщхъуныгъэ яӀэу Филиппи къалэм дэсхэм апостол Паул яхуитха тхылъ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kbd)", () => {
		const samples = [
			"Фӏэщхъуныгъэ яӀэу Филиппи къалэм дэсхэм апостол Паул яхуитха тхылъ 1:1",
			"Флп. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kbd)", () => {
		assert.equal(p.parse("1 Фес. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фес. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Фӏэщхъуныгъэ яӀэу Фессалоникэ къалэм дэсхэм Паул яхуитха япэ тхылъ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kbd)", () => {
		const samples = [
			"1 Фес. 1:1",
			"1. Фес. 1:1",
			"Фӏэщхъуныгъэ яӀэу Фессалоникэ къалэм дэсхэм Паул яхуитха япэ тхылъ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kbd)", () => {
		assert.equal(p.parse("2 Фес. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фес. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Фӏэщхъуныгъэ яӀэу Фессалоникэ дэсхэм апостол Паул яхуитха етӀуанэ тхылъ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kbd)", () => {
		const samples = [
			"2 Фес. 1:1",
			"2. Фес. 1:1",
			"Фӏэщхъуныгъэ яӀэу Фессалоникэ дэсхэм апостол Паул яхуитха етӀуанэ тхылъ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kbd)", () => {
		assert.equal(p.parse("1 Тим. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Апостол Паул Тимофей хуитха япэ тхылъ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kbd)", () => {
		const samples = [
			"1 Тим. 1:1",
			"1. Тим. 1:1",
			"Апостол Паул Тимофей хуитха япэ тхылъ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kbd)", () => {
		assert.equal(p.parse("2 Тим. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Апостол Паул Тимофей хуитха етӀуанэ тхылъ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kbd)", () => {
		const samples = [
			"2 Тим. 1:1",
			"2. Тим. 1:1",
			"Апостол Паул Тимофей хуитха етӀуанэ тхылъ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kbd)", () => {
		assert.equal(p.parse("Апостол Паул Тит хуитха тхылъ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kbd)", () => {
		const samples = [
			"Апостол Паул Тит хуитха тхылъ 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kbd)", () => {
		assert.equal(p.parse("Апостол Паул Филимон хуитха тхылъ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kbd)", () => {
		const samples = [
			"Апостол Паул Филимон хуитха тхылъ 1:1",
			"Флм. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kbd)", () => {
		assert.equal(p.parse("Еврейхэм яхуэгъэза тхылъ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kbd)", () => {
		const samples = [
			"Еврейхэм яхуэгъэза тхылъ 1:1",
			"Евр. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kbd)", () => {
		assert.equal(p.parse("Апостол Екъуб и тхылъ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ек. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kbd)", () => {
		const samples = [
			"Апостол Екъуб и тхылъ 1:1",
			"Ек. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kbd)", () => {
		assert.equal(p.parse("1 Пет. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пет. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петр 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kbd)", () => {
		const samples = [
			"1 Пет. 1:1",
			"1 Петр 1:1",
			"1. Пет. 1:1",
			"1. Петр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kbd)", () => {
		assert.equal(p.parse("2 Пет. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пет. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петр 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kbd)", () => {
		const samples = [
			"2 Пет. 1:1",
			"2 Петр 1:1",
			"2. Пет. 1:1",
			"2. Петр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kbd)", () => {
		assert.equal(p.parse("Иуд. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иудэ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kbd)", () => {
		const samples = [
			"Иуд. 1:1",
			"Иудэ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kbd)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Апостол Иуан и япэ тхылъ - Апостол Петр и ещанэ тхылъ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Апостол Иуан и япэ тхылъ – Апостол Петр и ещанэ тхылъ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Апостол Иуан и япэ тхылъ — Апостол Петр и ещанэ тхылъ").osis(), "1John.1-3John.1");
	});
});
