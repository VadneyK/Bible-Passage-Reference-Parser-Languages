import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bel.js";

describe("Localized book Gen (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bel)", () => {
		assert.equal(p.parse("Кніга Роду 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Быцьцё 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Быццё 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Род. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bel)", () => {
		const samples = [
			"Кніга Роду 1:1",
			"Быцьцё 1:1",
			"Быццё 1:1",
			"Род. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bel)", () => {
		assert.equal(p.parse("Кніга Выхаду 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Выхад 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Вых. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bel)", () => {
		const samples = [
			"Кніга Выхаду 1:1",
			"Выхад 1:1",
			"Вых. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bel)", () => {
		assert.equal(p.parse("Кніга Святарская 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Святар. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лявіт 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bel)", () => {
		const samples = [
			"Кніга Святарская 1:1",
			"Святар. 1:1",
			"Лявіт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bel)", () => {
		assert.equal(p.parse("Кніга Лічбаў 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Лікі 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Ліч. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bel)", () => {
		const samples = [
			"Кніга Лічбаў 1:1",
			"Лікі 1:1",
			"Ліч. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (bel)", () => {
		assert.equal(p.parse("Мудрасць Ісуса, сына Сіраха 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Эклезіясціка 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Сірах. 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (bel)", () => {
		const samples = [
			"Мудрасць Ісуса, сына Сіраха 1:1",
			"Эклезіясціка 1:1",
			"Сірах. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (bel)", () => {
		assert.equal(p.parse("Кніга Мудрасці 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Мудр. 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (bel)", () => {
		const samples = [
			"Кніга Мудрасці 1:1",
			"Мудр. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bel)", () => {
		assert.equal(p.parse("Ламентацыі Ярэміі 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ламен. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плач 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bel)", () => {
		const samples = [
			"Ламентацыі Ярэміі 1:1",
			"Ламен. 1:1",
			"Плач 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bel)", () => {
		assert.equal(p.parse("Адкрыццё Яна 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Адкрыцьцё 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Адкрыццё 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Адкр. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Адкр 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bel)", () => {
		const samples = [
			"Адкрыццё Яна 1:1",
			"Адкрыцьцё 1:1",
			"Адкрыццё 1:1",
			"Адкр. 1:1",
			"Адкр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bel)", () => {
		assert.equal(p.parse("Кніга Паўторанага Закону 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Другазаконьне 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Другі Закон 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Паўт. Зак. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bel)", () => {
		const samples = [
			"Кніга Паўторанага Закону 1:1",
			"Другазаконьне 1:1",
			"Другі Закон 1:1",
			"Паўт. Зак. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bel)", () => {
		assert.equal(p.parse("Кніга Ешуа 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Егошуа 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ісуса 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Еш. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bel)", () => {
		const samples = [
			"Кніга Ешуа 1:1",
			"Егошуа 1:1",
			"Ісуса 1:1",
			"Еш. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bel)", () => {
		assert.equal(p.parse("Кніга Суддзяў 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Судзьдзяў 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Суд. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bel)", () => {
		const samples = [
			"Кніга Суддзяў 1:1",
			"Судзьдзяў 1:1",
			"Суд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bel)", () => {
		assert.equal(p.parse("Кніга Рут 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bel)", () => {
		const samples = [
			"Кніга Рут 1:1",
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bel)", () => {
		assert.equal(p.parse("Кніга Ісаі 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ісаі 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ісая 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Іс. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bel)", () => {
		const samples = [
			"Кніга Ісаі 1:1",
			"Ісаі 1:1",
			"Ісая 1:1",
			"Іс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bel)", () => {
		assert.equal(p.parse("1Сам. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 кніга Самуэля 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Царстваў 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Самуэля 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. кніга Самуэля 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Царстваў 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Самуэля 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Першая кніга Самуэля 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Першая Царстваў 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Першая Самуэля 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Першая. кніга Самуэля 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Першая. Царстваў 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Першая. Самуэля 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Першы кніга Самуэля 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Першы Царстваў 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Першы Самуэля 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Першы. кніга Самуэля 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Першы. Царстваў 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Першы. Самуэля 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bel)", () => {
		const samples = [
			"1Сам. 1:1",
			"1 кніга Самуэля 1:1",
			"1 Царстваў 1:1",
			"1 Самуэля 1:1",
			"1. кніга Самуэля 1:1",
			"1. Царстваў 1:1",
			"1. Самуэля 1:1",
			"Першая кніга Самуэля 1:1",
			"Першая Царстваў 1:1",
			"Першая Самуэля 1:1",
			"Першая. кніга Самуэля 1:1",
			"Першая. Царстваў 1:1",
			"Першая. Самуэля 1:1",
			"Першы кніга Самуэля 1:1",
			"Першы Царстваў 1:1",
			"Першы Самуэля 1:1",
			"Першы. кніга Самуэля 1:1",
			"Першы. Царстваў 1:1",
			"Першы. Самуэля 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bel)", () => {
		assert.equal(p.parse("2Сам. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 кніга Самуэля 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Царстваў 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Самуэля 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. кніга Самуэля 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Царстваў 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Самуэля 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Другая кніга Самуэля 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Другая Царстваў 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Другая Самуэля 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Другая. кніга Самуэля 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Другая. Царстваў 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Другая. Самуэля 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Другі кніга Самуэля 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Другі Царстваў 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Другі Самуэля 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Другі. кніга Самуэля 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Другі. Царстваў 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Другі. Самуэля 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bel)", () => {
		const samples = [
			"2Сам. 1:1",
			"2 кніга Самуэля 1:1",
			"2 Царстваў 1:1",
			"2 Самуэля 1:1",
			"2. кніга Самуэля 1:1",
			"2. Царстваў 1:1",
			"2. Самуэля 1:1",
			"Другая кніга Самуэля 1:1",
			"Другая Царстваў 1:1",
			"Другая Самуэля 1:1",
			"Другая. кніга Самуэля 1:1",
			"Другая. Царстваў 1:1",
			"Другая. Самуэля 1:1",
			"Другі кніга Самуэля 1:1",
			"Другі Царстваў 1:1",
			"Другі Самуэля 1:1",
			"Другі. кніга Самуэля 1:1",
			"Другі. Царстваў 1:1",
			"Другі. Самуэля 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bel)", () => {
		assert.equal(p.parse("1 кніга Цароў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Валадароў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. кніга Цароў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Валадароў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Першая кніга Цароў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Першая Валадароў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Першая. кніга Цароў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Першая. Валадароў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Першы кніга Цароў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Першы Валадароў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Першы. кніга Цароў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Першы. Валадароў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Царстваў 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Цар. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bel)", () => {
		const samples = [
			"1 кніга Цароў 1:1",
			"1 Валадароў 1:1",
			"1. кніга Цароў 1:1",
			"1. Валадароў 1:1",
			"Першая кніга Цароў 1:1",
			"Першая Валадароў 1:1",
			"Першая. кніга Цароў 1:1",
			"Першая. Валадароў 1:1",
			"Першы кніга Цароў 1:1",
			"Першы Валадароў 1:1",
			"Першы. кніга Цароў 1:1",
			"Першы. Валадароў 1:1",
			"3 Царстваў 1:1",
			"1Цар. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bel)", () => {
		assert.equal(p.parse("2 кніга Цароў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Валадароў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. кніга Цароў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Валадароў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Другая кніга Цароў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Другая Валадароў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Другая. кніга Цароў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Другая. Валадароў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Другі кніга Цароў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Другі Валадароў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Другі. кніга Цароў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Другі. Валадароў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Царстваў 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Цар. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bel)", () => {
		const samples = [
			"2 кніга Цароў 1:1",
			"2 Валадароў 1:1",
			"2. кніга Цароў 1:1",
			"2. Валадароў 1:1",
			"Другая кніга Цароў 1:1",
			"Другая Валадароў 1:1",
			"Другая. кніга Цароў 1:1",
			"Другая. Валадароў 1:1",
			"Другі кніга Цароў 1:1",
			"Другі Валадароў 1:1",
			"Другі. кніга Цароў 1:1",
			"Другі. Валадароў 1:1",
			"4 Царстваў 1:1",
			"2Цар. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bel)", () => {
		assert.equal(p.parse("1 кніга Хронікаў 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Летапісаў 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. кніга Хронікаў 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Летапісаў 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Першая кніга Хронікаў 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Першая Летапісаў 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Першая. кніга Хронікаў 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Першая. Летапісаў 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Першы кніга Хронікаў 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Першы Летапісаў 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Першы. кніга Хронікаў 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Першы. Летапісаў 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Пар. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bel)", () => {
		const samples = [
			"1 кніга Хронікаў 1:1",
			"1 Летапісаў 1:1",
			"1. кніга Хронікаў 1:1",
			"1. Летапісаў 1:1",
			"Першая кніга Хронікаў 1:1",
			"Першая Летапісаў 1:1",
			"Першая. кніга Хронікаў 1:1",
			"Першая. Летапісаў 1:1",
			"Першы кніга Хронікаў 1:1",
			"Першы Летапісаў 1:1",
			"Першы. кніга Хронікаў 1:1",
			"Першы. Летапісаў 1:1",
			"1Пар. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bel)", () => {
		assert.equal(p.parse("2 кніга Хронікаў 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Летапісаў 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. кніга Хронікаў 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Летапісаў 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Другая кніга Хронікаў 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Другая Летапісаў 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Другая. кніга Хронікаў 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Другая. Летапісаў 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Другі кніга Хронікаў 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Другі Летапісаў 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Другі. кніга Хронікаў 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Другі. Летапісаў 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Пар. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bel)", () => {
		const samples = [
			"2 кніга Хронікаў 1:1",
			"2 Летапісаў 1:1",
			"2. кніга Хронікаў 1:1",
			"2. Летапісаў 1:1",
			"Другая кніга Хронікаў 1:1",
			"Другая Летапісаў 1:1",
			"Другая. кніга Хронікаў 1:1",
			"Другая. Летапісаў 1:1",
			"Другі кніга Хронікаў 1:1",
			"Другі Летапісаў 1:1",
			"Другі. кніга Хронікаў 1:1",
			"Другі. Летапісаў 1:1",
			"2Пар. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bel)", () => {
		assert.equal(p.parse("Кніга Эздры 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Эздр. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Эздры 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Эзра 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bel)", () => {
		const samples = [
			"Кніга Эздры 1:1",
			"Эздр. 1:1",
			"Эздры 1:1",
			"Эзра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bel)", () => {
		assert.equal(p.parse("Кніга Нэгэміі 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нэгэм. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нээміі 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нээмія 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bel)", () => {
		const samples = [
			"Кніга Нэгэміі 1:1",
			"Нэгэм. 1:1",
			"Нээміі 1:1",
			"Нээмія 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bel)", () => {
		assert.equal(p.parse("Кніга Эстэр 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эстэр 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bel)", () => {
		const samples = [
			"Кніга Эстэр 1:1",
			"Эстэр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bel)", () => {
		assert.equal(p.parse("Кніга Ёва 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ёва 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ёў 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bel)", () => {
		const samples = [
			"Кніга Ёва 1:1",
			"Ёва 1:1",
			"Ёў 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bel)", () => {
		assert.equal(p.parse("Кніга Псальмаў 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалтыр 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псальмы 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Пс. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псальм 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bel)", () => {
		const samples = [
			"Кніга Псальмаў 1:1",
			"Псалтыр 1:1",
			"Псальмы 1:1",
			"Пс. 1:1",
			"Псальм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bel)", () => {
		assert.equal(p.parse("Кніга Выслоўяў Саламонавых 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Прыповесьці 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Выслоўі 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Высл. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Прп 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bel)", () => {
		const samples = [
			"Кніга Выслоўяў Саламонавых 1:1",
			"Прыповесьці 1:1",
			"Выслоўі 1:1",
			"Высл. 1:1",
			"Прп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bel)", () => {
		assert.equal(p.parse("Кніга Эклезіяста 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Эклезіяста 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Эклезіяст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Экл. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bel)", () => {
		const samples = [
			"Кніга Эклезіяста 1:1",
			"Эклезіяста 1:1",
			"Эклезіяст 1:1",
			"Экл. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bel)", () => {
		assert.equal(p.parse("Песня з Песняў Саламонава 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Песьня 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Песн. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bel)", () => {
		const samples = [
			"Песня з Песняў Саламонава 1:1",
			"Песьня 1:1",
			"Песн. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bel)", () => {
		assert.equal(p.parse("Кніга Ярэміі 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ераміі 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ярэмія 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ярэм. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bel)", () => {
		const samples = [
			"Кніга Ярэміі 1:1",
			"Ераміі 1:1",
			"Ярэмія 1:1",
			"Ярэм. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bel)", () => {
		assert.equal(p.parse("Кніга Эзэкіэля 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езэкііля 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Эзэкіэль 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Эзэк. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bel)", () => {
		const samples = [
			"Кніга Эзэкіэля 1:1",
			"Езэкііля 1:1",
			"Эзэкіэль 1:1",
			"Эзэк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bel)", () => {
		assert.equal(p.parse("Кніга Даніэля 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Данііла 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Данііл 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bel)", () => {
		const samples = [
			"Кніга Даніэля 1:1",
			"Данііла 1:1",
			"Данііл 1:1",
			"Дан. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bel)", () => {
		assert.equal(p.parse("Кніга Осіі 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Асіі 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Осія 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ос. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bel)", () => {
		const samples = [
			"Кніга Осіі 1:1",
			"Асіі 1:1",
			"Осія 1:1",
			"Ос. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bel)", () => {
		assert.equal(p.parse("Кніга Ёэля 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ёіля 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ёэль 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bel)", () => {
		const samples = [
			"Кніга Ёэля 1:1",
			"Ёіля 1:1",
			"Ёэль 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bel)", () => {
		assert.equal(p.parse("Кніга Амоса 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амоса 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ам. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bel)", () => {
		const samples = [
			"Кніга Амоса 1:1",
			"Амоса 1:1",
			"Амос 1:1",
			"Ам. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bel)", () => {
		assert.equal(p.parse("Кніга Абдыі 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Абадыя 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Аўдзея 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Абд. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bel)", () => {
		const samples = [
			"Кніга Абдыі 1:1",
			"Абадыя 1:1",
			"Аўдзея 1:1",
			"Абд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bel)", () => {
		assert.equal(p.parse("Кніга Ёны 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ёна 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ёны 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bel)", () => {
		const samples = [
			"Кніга Ёны 1:1",
			"Ёна 1:1",
			"Ёны 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bel)", () => {
		assert.equal(p.parse("Кніга Міхея 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Міхей 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Міхея 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Міх. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bel)", () => {
		const samples = [
			"Кніга Міхея 1:1",
			"Міхей 1:1",
			"Міхея 1:1",
			"Міх. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bel)", () => {
		assert.equal(p.parse("Кніга Навума 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Навума 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Навум 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bel)", () => {
		const samples = [
			"Кніга Навума 1:1",
			"Навума 1:1",
			"Навум 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bel)", () => {
		assert.equal(p.parse("Кніга Абакука 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Абакума 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Абакум 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Абак. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bel)", () => {
		const samples = [
			"Кніга Абакука 1:1",
			"Абакума 1:1",
			"Абакум 1:1",
			"Абак. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bel)", () => {
		assert.equal(p.parse("Кніга Сафоніі 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Сафонія 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Сафона 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Саф. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bel)", () => {
		const samples = [
			"Кніга Сафоніі 1:1",
			"Сафонія 1:1",
			"Сафона 1:1",
			"Саф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bel)", () => {
		assert.equal(p.parse("Кніга Агэя 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Агей 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Агея 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Аг. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bel)", () => {
		const samples = [
			"Кніга Агэя 1:1",
			"Агей 1:1",
			"Агея 1:1",
			"Аг. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bel)", () => {
		assert.equal(p.parse("Кніга Захарыі 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Захарыі 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Захарыя 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зах. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bel)", () => {
		const samples = [
			"Кніга Захарыі 1:1",
			"Захарыі 1:1",
			"Захарыя 1:1",
			"Зах. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bel)", () => {
		assert.equal(p.parse("Кніга Малахіі 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малахіі 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малахія 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bel)", () => {
		const samples = [
			"Кніга Малахіі 1:1",
			"Малахіі 1:1",
			"Малахія 1:1",
			"Мал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bel)", () => {
		assert.equal(p.parse("Евангелле паводле Мацвея 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мацьвея 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мц. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мц 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bel)", () => {
		const samples = [
			"Евангелле паводле Мацвея 1:1",
			"Мацьвея 1:1",
			"Мц. 1:1",
			"Мц 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bel)", () => {
		assert.equal(p.parse("Евангелле паводле Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bel)", () => {
		const samples = [
			"Евангелле паводле Марка 1:1",
			"Марка 1:1",
			"Мк. 1:1",
			"Мк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bel)", () => {
		assert.equal(p.parse("Евангелле паводле Лукі 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лукаша 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лукі 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bel)", () => {
		const samples = [
			"Евангелле паводле Лукі 1:1",
			"Лукаша 1:1",
			"Лукі 1:1",
			"Лк. 1:1",
			"Лк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bel)", () => {
		assert.equal(p.parse("1Ян. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ліст Яна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Яна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ян 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ліст Яна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Яна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ян 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Першая ліст Яна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Першая Яна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Першая Ян 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Першая. ліст Яна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Першая. Яна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Першая. Ян 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Першы ліст Яна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Першы Яна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Першы Ян 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Першы. ліст Яна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Першы. Яна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Першы. Ян 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bel)", () => {
		const samples = [
			"1Ян. 1:1",
			"1 ліст Яна 1:1",
			"1 Яна 1:1",
			"1 Ян 1:1",
			"1. ліст Яна 1:1",
			"1. Яна 1:1",
			"1. Ян 1:1",
			"Першая ліст Яна 1:1",
			"Першая Яна 1:1",
			"Першая Ян 1:1",
			"Першая. ліст Яна 1:1",
			"Першая. Яна 1:1",
			"Першая. Ян 1:1",
			"Першы ліст Яна 1:1",
			"Першы Яна 1:1",
			"Першы Ян 1:1",
			"Першы. ліст Яна 1:1",
			"Першы. Яна 1:1",
			"Першы. Ян 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bel)", () => {
		assert.equal(p.parse("2Ян. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ліст Яна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Яна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ян 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ліст Яна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Яна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ян 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Другая ліст Яна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Другая Яна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Другая Ян 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Другая. ліст Яна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Другая. Яна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Другая. Ян 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Другі ліст Яна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Другі Яна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Другі Ян 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Другі. ліст Яна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Другі. Яна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Другі. Ян 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bel)", () => {
		const samples = [
			"2Ян. 1:1",
			"2 ліст Яна 1:1",
			"2 Яна 1:1",
			"2 Ян 1:1",
			"2. ліст Яна 1:1",
			"2. Яна 1:1",
			"2. Ян 1:1",
			"Другая ліст Яна 1:1",
			"Другая Яна 1:1",
			"Другая Ян 1:1",
			"Другая. ліст Яна 1:1",
			"Другая. Яна 1:1",
			"Другая. Ян 1:1",
			"Другі ліст Яна 1:1",
			"Другі Яна 1:1",
			"Другі Ян 1:1",
			"Другі. ліст Яна 1:1",
			"Другі. Яна 1:1",
			"Другі. Ян 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bel)", () => {
		assert.equal(p.parse("Трэці ліст Яна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Яна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ян 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ян. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bel)", () => {
		const samples = [
			"Трэці ліст Яна 1:1",
			"3 Яна 1:1",
			"3 Ян 1:1",
			"3Ян. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bel)", () => {
		assert.equal(p.parse("Евангелле паводле Яна 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ян. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Яна 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ян 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bel)", () => {
		const samples = [
			"Евангелле паводле Яна 1:1",
			"Ян. 1:1",
			"Яна 1:1",
			"Ян 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bel)", () => {
		assert.equal(p.parse("Дзеі святых Апосталаў 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Дзеі 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Дз 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bel)", () => {
		const samples = [
			"Дзеі святых Апосталаў 1:1",
			"Дзеі 1:1",
			"Дз 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bel)", () => {
		assert.equal(p.parse("Ліст да Рымлянаў 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рымлянаў 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рым. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рым 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bel)", () => {
		const samples = [
			"Ліст да Рымлянаў 1:1",
			"Рымлянаў 1:1",
			"Рым. 1:1",
			"Рым 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bel)", () => {
		assert.equal(p.parse("1 ліст да Карынцянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Карыньцянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Карынфянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Кар 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ліст да Карынцянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Карыньцянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Карынфянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кар 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першая ліст да Карынцянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першая Карыньцянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першая Карынфянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першая Кар 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першая. ліст да Карынцянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першая. Карыньцянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першая. Карынфянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першая. Кар 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першы ліст да Карынцянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першы Карыньцянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першы Карынфянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першы Кар 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першы. ліст да Карынцянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першы. Карыньцянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першы. Карынфянаў 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Першы. Кар 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Кар. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bel)", () => {
		const samples = [
			"1 ліст да Карынцянаў 1:1",
			"1 Карыньцянаў 1:1",
			"1 Карынфянаў 1:1",
			"1 Кар 1:1",
			"1. ліст да Карынцянаў 1:1",
			"1. Карыньцянаў 1:1",
			"1. Карынфянаў 1:1",
			"1. Кар 1:1",
			"Першая ліст да Карынцянаў 1:1",
			"Першая Карыньцянаў 1:1",
			"Першая Карынфянаў 1:1",
			"Першая Кар 1:1",
			"Першая. ліст да Карынцянаў 1:1",
			"Першая. Карыньцянаў 1:1",
			"Першая. Карынфянаў 1:1",
			"Першая. Кар 1:1",
			"Першы ліст да Карынцянаў 1:1",
			"Першы Карыньцянаў 1:1",
			"Першы Карынфянаў 1:1",
			"Першы Кар 1:1",
			"Першы. ліст да Карынцянаў 1:1",
			"Першы. Карыньцянаў 1:1",
			"Першы. Карынфянаў 1:1",
			"Першы. Кар 1:1",
			"1Кар. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bel)", () => {
		assert.equal(p.parse("2 ліст да Карынцянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Карыньцянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Карынфянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Кар 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ліст да Карынцянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Карыньцянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Карынфянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кар 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другая ліст да Карынцянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другая Карыньцянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другая Карынфянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другая Кар 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другая. ліст да Карынцянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другая. Карыньцянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другая. Карынфянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другая. Кар 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другі ліст да Карынцянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другі Карыньцянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другі Карынфянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другі Кар 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другі. ліст да Карынцянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другі. Карыньцянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другі. Карынфянаў 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Другі. Кар 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Кар. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bel)", () => {
		const samples = [
			"2 ліст да Карынцянаў 1:1",
			"2 Карыньцянаў 1:1",
			"2 Карынфянаў 1:1",
			"2 Кар 1:1",
			"2. ліст да Карынцянаў 1:1",
			"2. Карыньцянаў 1:1",
			"2. Карынфянаў 1:1",
			"2. Кар 1:1",
			"Другая ліст да Карынцянаў 1:1",
			"Другая Карыньцянаў 1:1",
			"Другая Карынфянаў 1:1",
			"Другая Кар 1:1",
			"Другая. ліст да Карынцянаў 1:1",
			"Другая. Карыньцянаў 1:1",
			"Другая. Карынфянаў 1:1",
			"Другая. Кар 1:1",
			"Другі ліст да Карынцянаў 1:1",
			"Другі Карыньцянаў 1:1",
			"Другі Карынфянаў 1:1",
			"Другі Кар 1:1",
			"Другі. ліст да Карынцянаў 1:1",
			"Другі. Карыньцянаў 1:1",
			"Другі. Карынфянаў 1:1",
			"Другі. Кар 1:1",
			"2Кар. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bel)", () => {
		assert.equal(p.parse("Ліст да Калосцаў 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Каласянаў 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Клс. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кал 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bel)", () => {
		const samples = [
			"Ліст да Калосцаў 1:1",
			"Каласянаў 1:1",
			"Клс. 1:1",
			"Кал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bel)", () => {
		assert.equal(p.parse("Ліст да Галатаў 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галятаў 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bel)", () => {
		const samples = [
			"Ліст да Галатаў 1:1",
			"Галятаў 1:1",
			"Гал. 1:1",
			"Гал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bel)", () => {
		assert.equal(p.parse("Ліст да Эфесцаў 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфэсянаў 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфэсцаў 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bel)", () => {
		const samples = [
			"Ліст да Эфесцаў 1:1",
			"Эфэсянаў 1:1",
			"Эфэсцаў 1:1",
			"Эф. 1:1",
			"Эф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bel)", () => {
		assert.equal(p.parse("Ліст да Піліпцаў 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Піліпянаў 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Філіпянаў 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Плп. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bel)", () => {
		const samples = [
			"Ліст да Піліпцаў 1:1",
			"Піліпянаў 1:1",
			"Філіпянаў 1:1",
			"Плп. 1:1",
			"Флп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bel)", () => {
		assert.equal(p.parse("1 ліст да Тэсалонцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Фесалонікійцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Тэсалонцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Тэс 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ліст да Тэсалонцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фесалонікійцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Тэсалонцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Тэс 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першая ліст да Тэсалонцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першая Фесалонікійцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першая Тэсалонцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першая Тэс 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першая. ліст да Тэсалонцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першая. Фесалонікійцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першая. Тэсалонцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першая. Тэс 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першы ліст да Тэсалонцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першы Фесалонікійцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першы Тэсалонцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першы Тэс 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першы. ліст да Тэсалонцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першы. Фесалонікійцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першы. Тэсалонцаў 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Першы. Тэс 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Тэс. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bel)", () => {
		const samples = [
			"1 ліст да Тэсалонцаў 1:1",
			"1 Фесалонікійцаў 1:1",
			"1 Тэсалонцаў 1:1",
			"1 Тэс 1:1",
			"1. ліст да Тэсалонцаў 1:1",
			"1. Фесалонікійцаў 1:1",
			"1. Тэсалонцаў 1:1",
			"1. Тэс 1:1",
			"Першая ліст да Тэсалонцаў 1:1",
			"Першая Фесалонікійцаў 1:1",
			"Першая Тэсалонцаў 1:1",
			"Першая Тэс 1:1",
			"Першая. ліст да Тэсалонцаў 1:1",
			"Першая. Фесалонікійцаў 1:1",
			"Першая. Тэсалонцаў 1:1",
			"Першая. Тэс 1:1",
			"Першы ліст да Тэсалонцаў 1:1",
			"Першы Фесалонікійцаў 1:1",
			"Першы Тэсалонцаў 1:1",
			"Першы Тэс 1:1",
			"Першы. ліст да Тэсалонцаў 1:1",
			"Першы. Фесалонікійцаў 1:1",
			"Першы. Тэсалонцаў 1:1",
			"Першы. Тэс 1:1",
			"1Тэс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bel)", () => {
		assert.equal(p.parse("2 ліст да Тэсалонцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Фесалонікійцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Тэсалонцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Тэс 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ліст да Тэсалонцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фесалонікійцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Тэсалонцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Тэс 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другая ліст да Тэсалонцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другая Фесалонікійцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другая Тэсалонцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другая Тэс 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другая. ліст да Тэсалонцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другая. Фесалонікійцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другая. Тэсалонцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другая. Тэс 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другі ліст да Тэсалонцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другі Фесалонікійцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другі Тэсалонцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другі Тэс 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другі. ліст да Тэсалонцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другі. Фесалонікійцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другі. Тэсалонцаў 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Другі. Тэс 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Тэс. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bel)", () => {
		const samples = [
			"2 ліст да Тэсалонцаў 1:1",
			"2 Фесалонікійцаў 1:1",
			"2 Тэсалонцаў 1:1",
			"2 Тэс 1:1",
			"2. ліст да Тэсалонцаў 1:1",
			"2. Фесалонікійцаў 1:1",
			"2. Тэсалонцаў 1:1",
			"2. Тэс 1:1",
			"Другая ліст да Тэсалонцаў 1:1",
			"Другая Фесалонікійцаў 1:1",
			"Другая Тэсалонцаў 1:1",
			"Другая Тэс 1:1",
			"Другая. ліст да Тэсалонцаў 1:1",
			"Другая. Фесалонікійцаў 1:1",
			"Другая. Тэсалонцаў 1:1",
			"Другая. Тэс 1:1",
			"Другі ліст да Тэсалонцаў 1:1",
			"Другі Фесалонікійцаў 1:1",
			"Другі Тэсалонцаў 1:1",
			"Другі Тэс 1:1",
			"Другі. ліст да Тэсалонцаў 1:1",
			"Другі. Фесалонікійцаў 1:1",
			"Другі. Тэсалонцаў 1:1",
			"Другі. Тэс 1:1",
			"2Тэс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bel)", () => {
		assert.equal(p.parse("1 ліст да Цімафея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Цімафея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Цім 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ліст да Цімафея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Цімафея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Цім 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Першая ліст да Цімафея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Першая Цімафея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Першая Цім 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Першая. ліст да Цімафея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Першая. Цімафея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Першая. Цім 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Першы ліст да Цімафея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Першы Цімафея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Першы Цім 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Першы. ліст да Цімафея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Першы. Цімафея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Першы. Цім 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Цім. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bel)", () => {
		const samples = [
			"1 ліст да Цімафея 1:1",
			"1 Цімафея 1:1",
			"1 Цім 1:1",
			"1. ліст да Цімафея 1:1",
			"1. Цімафея 1:1",
			"1. Цім 1:1",
			"Першая ліст да Цімафея 1:1",
			"Першая Цімафея 1:1",
			"Першая Цім 1:1",
			"Першая. ліст да Цімафея 1:1",
			"Першая. Цімафея 1:1",
			"Першая. Цім 1:1",
			"Першы ліст да Цімафея 1:1",
			"Першы Цімафея 1:1",
			"Першы Цім 1:1",
			"Першы. ліст да Цімафея 1:1",
			"Першы. Цімафея 1:1",
			"Першы. Цім 1:1",
			"1Цім. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bel)", () => {
		assert.equal(p.parse("2 ліст да Цімафея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Цімафея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Цім 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ліст да Цімафея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Цімафея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Цім 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Другая ліст да Цімафея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Другая Цімафея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Другая Цім 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Другая. ліст да Цімафея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Другая. Цімафея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Другая. Цім 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Другі ліст да Цімафея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Другі Цімафея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Другі Цім 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Другі. ліст да Цімафея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Другі. Цімафея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Другі. Цім 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Цім. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bel)", () => {
		const samples = [
			"2 ліст да Цімафея 1:1",
			"2 Цімафея 1:1",
			"2 Цім 1:1",
			"2. ліст да Цімафея 1:1",
			"2. Цімафея 1:1",
			"2. Цім 1:1",
			"Другая ліст да Цімафея 1:1",
			"Другая Цімафея 1:1",
			"Другая Цім 1:1",
			"Другая. ліст да Цімафея 1:1",
			"Другая. Цімафея 1:1",
			"Другая. Цім 1:1",
			"Другі ліст да Цімафея 1:1",
			"Другі Цімафея 1:1",
			"Другі Цім 1:1",
			"Другі. ліст да Цімафея 1:1",
			"Другі. Цімафея 1:1",
			"Другі. Цім 1:1",
			"2Цім. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bel)", () => {
		assert.equal(p.parse("Ліст да Ціта 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ціт. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ціта 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ціт 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bel)", () => {
		const samples = [
			"Ліст да Ціта 1:1",
			"Ціт. 1:1",
			"Ціта 1:1",
			"Ціт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bel)", () => {
		assert.equal(p.parse("Ліст да Філімона 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Філімона 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bel)", () => {
		const samples = [
			"Ліст да Філімона 1:1",
			"Філімона 1:1",
			"Флм. 1:1",
			"Флм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bel)", () => {
		assert.equal(p.parse("Ліст да Гебраяў 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Габрэяў 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Гебраяў 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Геб. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Гебр 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bel)", () => {
		const samples = [
			"Ліст да Гебраяў 1:1",
			"Габрэяў 1:1",
			"Гебраяў 1:1",
			"Геб. 1:1",
			"Гебр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bel)", () => {
		assert.equal(p.parse("Ліст Якуба 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Якава 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Якуба 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Як. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Як 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bel)", () => {
		const samples = [
			"Ліст Якуба 1:1",
			"Якава 1:1",
			"Якуба 1:1",
			"Як. 1:1",
			"Як 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bel)", () => {
		assert.equal(p.parse("1 ліст Пётры 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Пятра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Пт 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ліст Пётры 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пятра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пт 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Першая ліст Пётры 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Першая Пятра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Першая Пт 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Першая. ліст Пётры 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Першая. Пятра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Першая. Пт 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Першы ліст Пётры 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Першы Пятра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Першы Пт 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Першы. ліст Пётры 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Першы. Пятра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Першы. Пт 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Пёт. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bel)", () => {
		const samples = [
			"1 ліст Пётры 1:1",
			"1 Пятра 1:1",
			"1 Пт 1:1",
			"1. ліст Пётры 1:1",
			"1. Пятра 1:1",
			"1. Пт 1:1",
			"Першая ліст Пётры 1:1",
			"Першая Пятра 1:1",
			"Першая Пт 1:1",
			"Першая. ліст Пётры 1:1",
			"Першая. Пятра 1:1",
			"Першая. Пт 1:1",
			"Першы ліст Пётры 1:1",
			"Першы Пятра 1:1",
			"Першы Пт 1:1",
			"Першы. ліст Пётры 1:1",
			"Першы. Пятра 1:1",
			"Першы. Пт 1:1",
			"1Пёт. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bel)", () => {
		assert.equal(p.parse("2 ліст Пётры 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Пятра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Пт 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ліст Пётры 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пятра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пт 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Другая ліст Пётры 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Другая Пятра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Другая Пт 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Другая. ліст Пётры 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Другая. Пятра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Другая. Пт 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Другі ліст Пётры 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Другі Пятра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Другі Пт 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Другі. ліст Пётры 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Другі. Пятра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Другі. Пт 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Пёт. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bel)", () => {
		const samples = [
			"2 ліст Пётры 1:1",
			"2 Пятра 1:1",
			"2 Пт 1:1",
			"2. ліст Пётры 1:1",
			"2. Пятра 1:1",
			"2. Пт 1:1",
			"Другая ліст Пётры 1:1",
			"Другая Пятра 1:1",
			"Другая Пт 1:1",
			"Другая. ліст Пётры 1:1",
			"Другая. Пятра 1:1",
			"Другая. Пт 1:1",
			"Другі ліст Пётры 1:1",
			"Другі Пятра 1:1",
			"Другі Пт 1:1",
			"Другі. ліст Пётры 1:1",
			"Другі. Пятра 1:1",
			"Другі. Пт 1:1",
			"2Пёт. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bel)", () => {
		assert.equal(p.parse("Ліст Юды 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Юда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Юды 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bel)", () => {
		const samples = [
			"Ліст Юды 1:1",
			"Юда 1:1",
			"Юды 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (bel)", () => {
		assert.equal(p.parse("Кніга Тобіі 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Тоб. 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (bel)", () => {
		const samples = [
			"Кніга Тобіі 1:1",
			"Тоб. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (bel)", () => {
		assert.equal(p.parse("Кніга Юдыт 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Юдыт 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (bel)", () => {
		const samples = [
			"Кніга Юдыт 1:1",
			"Юдыт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (bel)", () => {
		assert.equal(p.parse("Кніга Баруха 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Барух 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (bel)", () => {
		const samples = [
			"Кніга Баруха 1:1",
			"Барух 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (bel)", () => {
		assert.equal(p.parse("1-я Кніга Макабэяў 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Мак. 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (bel)", () => {
		const samples = [
			"1-я Кніга Макабэяў 1:1",
			"1Мак. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (bel)", () => {
		assert.equal(p.parse("2-я Кніга Макабэяў 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Мак. 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (bel)", () => {
		const samples = [
			"2-я Кніга Макабэяў 1:1",
			"2Мак. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bel)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ян. - Трэці ліст Яна").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ян. – Трэці ліст Яна").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ян. — Трэці ліст Яна").osis(), "1John.1-3John.1");
	});
});
