import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bul.js";

describe("Localized book John (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bul)", () => {
		assert.equal(p.parse("Евангелието според Йоан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Йоан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("От Иоана свето Евангелие 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Евангелие от Йоан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("От Иоана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Иоан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Йн 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bul)", () => {
		const samples = [
			"Евангелието според Йоан 1:1",
			"Йоан 1:1",
			"От Иоана свето Евангелие 1:1",
			"Евангелие от Йоан 1:1",
			"От Иоана 1:1",
			"John 1:1",
			"Иоан 1:1",
			"Йн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bul)", () => {
		assert.equal(p.parse("Първа Моисеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Първа. Моисеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Първо Моисеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Първо. Моисеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Моисеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Моисеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Моисеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. Моисеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Първа книга Моисеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Битие 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Бит 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Първа книга Моисеева – Битие 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bul)", () => {
		const samples = [
			"Първа Моисеева 1:1",
			"Първа. Моисеева 1:1",
			"Първо Моисеева 1:1",
			"Първо. Моисеева 1:1",
			"1 Моисеева 1:1",
			"1. Моисеева 1:1",
			"I Моисеева 1:1",
			"I. Моисеева 1:1",
			"Първа книга Моисеева 1:1",
			"Битие 1:1",
			"Gen 1:1",
			"Бит 1:1",
			"Първа книга Моисеева – Битие 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bul)", () => {
		assert.equal(p.parse("Втора Моисеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Втора. Моисеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Второ Моисеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Второ. Моисеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Моисеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Моисеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Моисеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. Моисеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Втора книга Моисеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Изход 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Изх 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Втора книга Моисеева – Изход 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bul)", () => {
		const samples = [
			"Втора Моисеева 1:1",
			"Втора. Моисеева 1:1",
			"Второ Моисеева 1:1",
			"Второ. Моисеева 1:1",
			"2 Моисеева 1:1",
			"2. Моисеева 1:1",
			"II Моисеева 1:1",
			"II. Моисеева 1:1",
			"Втора книга Моисеева 1:1",
			"Изход 1:1",
			"Exod 1:1",
			"Изх 1:1",
			"Втора книга Моисеева – Изход 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bul)", () => {
		assert.equal(p.parse("Трета Моисеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трета. Моисеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трето Моисеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трето. Моисеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Моисеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Моисеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Моисеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. Моисеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трета книга Моисеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Левит 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лев 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трета книга Моисеева – Левит 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bul)", () => {
		const samples = [
			"Трета Моисеева 1:1",
			"Трета. Моисеева 1:1",
			"Трето Моисеева 1:1",
			"Трето. Моисеева 1:1",
			"3 Моисеева 1:1",
			"3. Моисеева 1:1",
			"III Моисеева 1:1",
			"III. Моисеева 1:1",
			"Трета книга Моисеева 1:1",
			"Левит 1:1",
			"Lev 1:1",
			"Лев 1:1",
			"Трета книга Моисеева – Левит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bul)", () => {
		assert.equal(p.parse("Четвърта Моисеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Четвърта. Моисеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Четвърто Моисеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Четвърто. Моисеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Моисеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Моисеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Моисеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. Моисеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Четвърта книга Моисеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Числа 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Числ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Чис 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Четвърта книга Моисеева – Числа 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bul)", () => {
		const samples = [
			"Четвърта Моисеева 1:1",
			"Четвърта. Моисеева 1:1",
			"Четвърто Моисеева 1:1",
			"Четвърто. Моисеева 1:1",
			"4 Моисеева 1:1",
			"4. Моисеева 1:1",
			"IV Моисеева 1:1",
			"IV. Моисеева 1:1",
			"Четвърта книга Моисеева 1:1",
			"Числа 1:1",
			"Числ 1:1",
			"Num 1:1",
			"Чис 1:1",
			"Четвърта книга Моисеева – Числа 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (bul)", () => {
		assert.equal(p.parse("Вил и змеят 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Бел 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Вил 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (bul)", () => {
		const samples = [
			"Вил и змеят 1:1",
			"Bel 1:1",
			"Бел 1:1",
			"Вил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (bul)", () => {
		assert.equal(p.parse("Книга Премъдрост на Иисуса, син Сирахов 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Премъдрост на Иисус, син Сирахов 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Книга на Сирах 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Сирахов 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Сирах 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Сир 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (bul)", () => {
		const samples = [
			"Книга Премъдрост на Иисуса, син Сирахов 1:1",
			"Премъдрост на Иисус, син Сирахов 1:1",
			"Книга на Сирах 1:1",
			"Сирахов 1:1",
			"Сирах 1:1",
			"Sir 1:1",
			"Сир 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (bul)", () => {
		assert.equal(p.parse("Книга Премъдрост Соломонова 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Премъдрост Соломонова 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Премъдрост на Соломон 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Книга на мъдростта 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Премъдрост 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Прем 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (bul)", () => {
		const samples = [
			"Книга Премъдрост Соломонова 1:1",
			"Премъдрост Соломонова 1:1",
			"Премъдрост на Соломон 1:1",
			"Книга на мъдростта 1:1",
			"Премъдрост 1:1",
			"Прем 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bul)", () => {
		assert.equal(p.parse("Книга Плач Иеремиев 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плачът на Йеремия 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плачът на Еремия 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плач Иеремиев 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плач Еремиев 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плач Иер 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("П. Йер 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("П Йер 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плач 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bul)", () => {
		const samples = [
			"Книга Плач Иеремиев 1:1",
			"Плачът на Йеремия 1:1",
			"Плачът на Еремия 1:1",
			"Плач Иеремиев 1:1",
			"Плач Еремиев 1:1",
			"Плач Иер 1:1",
			"П. Йер 1:1",
			"П Йер 1:1",
			"Плач 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (bul)", () => {
		assert.equal(p.parse("Послание на Иеремия 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Послание на Йеремия 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Поел. Иер 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Поел Иер 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Пос. Йер 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Пос Йер 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (bul)", () => {
		const samples = [
			"Послание на Иеремия 1:1",
			"Послание на Йеремия 1:1",
			"Поел. Иер 1:1",
			"Поел Иер 1:1",
			"Пос. Йер 1:1",
			"Пос Йер 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bul)", () => {
		assert.equal(p.parse("Откровение на св. Иоана Богослова 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Откровение на св Иоана Богослова 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Откровението на Йоан 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Откровение на Йоан 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Апокалипсис 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Откровение 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Откр 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Отк 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Откровение на Апостол Йоан 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bul)", () => {
		const samples = [
			"Откровение на св. Иоана Богослова 1:1",
			"Откровение на св Иоана Богослова 1:1",
			"Откровението на Йоан 1:1",
			"Откровение на Йоан 1:1",
			"Апокалипсис 1:1",
			"Откровение 1:1",
			"Откр 1:1",
			"Rev 1:1",
			"Отк 1:1",
			"Откровение на Апостол Йоан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (bul)", () => {
		assert.equal(p.parse("Молитвата на Манасия 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Манасия 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("М. Ман 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("М Ман 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (bul)", () => {
		const samples = [
			"Молитвата на Манасия 1:1",
			"Манасия 1:1",
			"М. Ман 1:1",
			"PrMan 1:1",
			"М Ман 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bul)", () => {
		assert.equal(p.parse("Пета книга Моисеева 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Второзаконие 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Моисеева 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Второзак 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Втор 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Вт 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Пета книга Моисеева – Второзаконие 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bul)", () => {
		const samples = [
			"Пета книга Моисеева 1:1",
			"Второзаконие 1:1",
			"5 Моисеева 1:1",
			"Второзак 1:1",
			"Deut 1:1",
			"Втор 1:1",
			"Вт 1:1",
			"Пета книга Моисеева – Второзаконие 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bul)", () => {
		assert.equal(p.parse("Книга на Исус Навиев 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Книга Иисус Навин 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Иисус Навин 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Исус Навиев 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Исус Навин 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Иис. Нав 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Иис Нав 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ис. Нав 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ис Нав 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("И Н 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("И. Н 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("И.Н 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bul)", () => {
		const samples = [
			"Книга на Исус Навиев 1:1",
			"Книга Иисус Навин 1:1",
			"Иисус Навин 1:1",
			"Исус Навиев 1:1",
			"Исус Навин 1:1",
			"Иис. Нав 1:1",
			"Иис Нав 1:1",
			"Ис. Нав 1:1",
			"Ис Нав 1:1",
			"Josh 1:1",
			"И Н 1:1",
			"И. Н 1:1",
			"И.Н 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bul)", () => {
		assert.equal(p.parse("Книга Съдии Израилеви 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Книга на съдиите 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Съдии Израилеви 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Съдии 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Съд 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Съдиите 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bul)", () => {
		const samples = [
			"Книга Съдии Израилеви 1:1",
			"Книга на съдиите 1:1",
			"Съдии Израилеви 1:1",
			"Съдии 1:1",
			"Judg 1:1",
			"Съд 1:1",
			"Съдиите 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bul)", () => {
		assert.equal(p.parse("Книга Рут 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bul)", () => {
		const samples = [
			"Книга Рут 1:1",
			"Ruth 1:1",
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (bul)", () => {
		assert.equal(p.parse("Първа книга на Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Ездр 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Езд 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Първа Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Първа. Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Първо Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Първо. Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ездра 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (bul)", () => {
		const samples = [
			"Първа книга на Ездра 1:1",
			"1 Ездра 1:1",
			"1 Ездр 1:1",
			"1 Езд 1:1",
			"1Esd 1:1",
			"Първа Ездра 1:1",
			"Първа. Ездра 1:1",
			"Първо Ездра 1:1",
			"Първо. Ездра 1:1",
			"1. Ездра 1:1",
			"I Ездра 1:1",
			"I. Ездра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (bul)", () => {
		assert.equal(p.parse("Втора книга на Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ездр 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3 Ездр 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Езд 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Втора Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Втора. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Второ Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Второ. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Трета Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Трета. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Трето Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Трето. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3 Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("III Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("III. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Трета книга на Ездра 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (bul)", () => {
		const samples = [
			"Втора книга на Ездра 1:1",
			"2 Ездра 1:1",
			"2 Ездр 1:1",
			"3 Ездр 1:1",
			"2 Езд 1:1",
			"2Esd 1:1",
			"Втора Ездра 1:1",
			"Втора. Ездра 1:1",
			"Второ Ездра 1:1",
			"Второ. Ездра 1:1",
			"2. Ездра 1:1",
			"II Ездра 1:1",
			"II. Ездра 1:1",
			"Трета Ездра 1:1",
			"Трета. Ездра 1:1",
			"Трето Ездра 1:1",
			"Трето. Ездра 1:1",
			"3 Ездра 1:1",
			"3. Ездра 1:1",
			"III Ездра 1:1",
			"III. Ездра 1:1",
			"Трета книга на Ездра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bul)", () => {
		assert.equal(p.parse("Ездра 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Книга на Ездра 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езд 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bul)", () => {
		const samples = [
			"Ездра 1:1",
			"Книга на Ездра 1:1",
			"Ezra 1:1",
			"Езд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bul)", () => {
		assert.equal(p.parse("Книга на пророк Исаия 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Исаия 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Исая 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ис 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bul)", () => {
		const samples = [
			"Книга на пророк Исаия 1:1",
			"Исаия 1:1",
			"Исая 1:1",
			"Isa 1:1",
			"Ис 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bul)", () => {
		assert.equal(p.parse("Първа Книга на царете 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа Царства 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа Царе 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа Цар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа. Книга на царете 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа. Царства 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа. Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа. Царе 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа. Цар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първо Книга на царете 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първо Царства 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първо Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първо Царе 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първо Цар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първо. Книга на царете 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първо. Царства 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първо. Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първо. Царе 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първо. Цар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Книга на царете 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Царства 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Царе 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Цар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Книга на царете 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Царства 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Царе 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Цар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Книга на царете 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Царства 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Царе 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Цар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Книга на царете 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Царства 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Царе 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Цар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа Самуил 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа. Самуил 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първо Самуил 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първо. Самуил 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Самуил 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Самуил 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Самуил 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Самуил 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа книга на Самуил 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Първа книга Царства 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Ц 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bul)", () => {
		const samples = [
			"Първа Книга на царете 1:1",
			"Първа Царства 1:1",
			"Първа Царств 1:1",
			"Първа Царе 1:1",
			"Първа Цар 1:1",
			"Първа. Книга на царете 1:1",
			"Първа. Царства 1:1",
			"Първа. Царств 1:1",
			"Първа. Царе 1:1",
			"Първа. Цар 1:1",
			"Първо Книга на царете 1:1",
			"Първо Царства 1:1",
			"Първо Царств 1:1",
			"Първо Царе 1:1",
			"Първо Цар 1:1",
			"Първо. Книга на царете 1:1",
			"Първо. Царства 1:1",
			"Първо. Царств 1:1",
			"Първо. Царе 1:1",
			"Първо. Цар 1:1",
			"1 Книга на царете 1:1",
			"1 Царства 1:1",
			"1 Царств 1:1",
			"1 Царе 1:1",
			"1 Цар 1:1",
			"1. Книга на царете 1:1",
			"1. Царства 1:1",
			"1. Царств 1:1",
			"1. Царе 1:1",
			"1. Цар 1:1",
			"I Книга на царете 1:1",
			"I Царства 1:1",
			"I Царств 1:1",
			"I Царе 1:1",
			"I Цар 1:1",
			"I. Книга на царете 1:1",
			"I. Царства 1:1",
			"I. Царств 1:1",
			"I. Царе 1:1",
			"I. Цар 1:1",
			"Първа Самуил 1:1",
			"Първа. Самуил 1:1",
			"Първо Самуил 1:1",
			"Първо. Самуил 1:1",
			"1 Самуил 1:1",
			"1. Самуил 1:1",
			"I Самуил 1:1",
			"I. Самуил 1:1",
			"Първа книга на Самуил 1:1",
			"Първа книга Царства 1:1",
			"1Sam 1:1",
			"1 Ц 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bul)", () => {
		assert.equal(p.parse("Втора Книга на царете 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора Царства 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора Царе 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора Цар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора. Книга на царете 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора. Царства 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора. Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора. Царе 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора. Цар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Второ Книга на царете 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Второ Царства 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Второ Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Второ Царе 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Второ Цар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Второ. Книга на царете 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Второ. Царства 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Второ. Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Второ. Царе 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Второ. Цар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Книга на царете 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Царства 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Царе 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Цар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Книга на царете 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Царства 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Царе 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Цар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Книга на царете 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Царства 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Царе 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Цар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Книга на царете 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Царства 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Царе 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Цар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора Самуил 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора. Самуил 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Второ Самуил 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Второ. Самуил 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Самуил 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Самуил 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Самуил 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Самуил 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора книга на Самуил 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Втора книга Царства 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Ц 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bul)", () => {
		const samples = [
			"Втора Книга на царете 1:1",
			"Втора Царства 1:1",
			"Втора Царств 1:1",
			"Втора Царе 1:1",
			"Втора Цар 1:1",
			"Втора. Книга на царете 1:1",
			"Втора. Царства 1:1",
			"Втора. Царств 1:1",
			"Втора. Царе 1:1",
			"Втора. Цар 1:1",
			"Второ Книга на царете 1:1",
			"Второ Царства 1:1",
			"Второ Царств 1:1",
			"Второ Царе 1:1",
			"Второ Цар 1:1",
			"Второ. Книга на царете 1:1",
			"Второ. Царства 1:1",
			"Второ. Царств 1:1",
			"Второ. Царе 1:1",
			"Второ. Цар 1:1",
			"2 Книга на царете 1:1",
			"2 Царства 1:1",
			"2 Царств 1:1",
			"2 Царе 1:1",
			"2 Цар 1:1",
			"2. Книга на царете 1:1",
			"2. Царства 1:1",
			"2. Царств 1:1",
			"2. Царе 1:1",
			"2. Цар 1:1",
			"II Книга на царете 1:1",
			"II Царства 1:1",
			"II Царств 1:1",
			"II Царе 1:1",
			"II Цар 1:1",
			"II. Книга на царете 1:1",
			"II. Царства 1:1",
			"II. Царств 1:1",
			"II. Царе 1:1",
			"II. Цар 1:1",
			"Втора Самуил 1:1",
			"Втора. Самуил 1:1",
			"Второ Самуил 1:1",
			"Второ. Самуил 1:1",
			"2 Самуил 1:1",
			"2. Самуил 1:1",
			"II Самуил 1:1",
			"II. Самуил 1:1",
			"Втора книга на Самуил 1:1",
			"Втора книга Царства 1:1",
			"2Sam 1:1",
			"2 Ц 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bul)", () => {
		assert.equal(p.parse("Трета Книга на царете 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трета Царства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трета Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трета Царе 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трета Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трета. Книга на царете 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трета. Царства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трета. Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трета. Царе 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трета. Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трето Книга на царете 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трето Царства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трето Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трето Царе 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трето Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трето. Книга на царете 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трето. Царства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трето. Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трето. Царе 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трето. Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Книга на царете 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Царства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Царе 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Книга на царете 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Царства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Царе 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III Книга на царете 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III Царства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III Царе 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III. Книга на царете 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III. Царства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III. Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III. Царе 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III. Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трета книга на царете 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трета книга Царства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Ц 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bul)", () => {
		const samples = [
			"Трета Книга на царете 1:1",
			"Трета Царства 1:1",
			"Трета Царств 1:1",
			"Трета Царе 1:1",
			"Трета Цар 1:1",
			"Трета. Книга на царете 1:1",
			"Трета. Царства 1:1",
			"Трета. Царств 1:1",
			"Трета. Царе 1:1",
			"Трета. Цар 1:1",
			"Трето Книга на царете 1:1",
			"Трето Царства 1:1",
			"Трето Царств 1:1",
			"Трето Царе 1:1",
			"Трето Цар 1:1",
			"Трето. Книга на царете 1:1",
			"Трето. Царства 1:1",
			"Трето. Царств 1:1",
			"Трето. Царе 1:1",
			"Трето. Цар 1:1",
			"3 Книга на царете 1:1",
			"3 Царства 1:1",
			"3 Царств 1:1",
			"3 Царе 1:1",
			"3 Цар 1:1",
			"3. Книга на царете 1:1",
			"3. Царства 1:1",
			"3. Царств 1:1",
			"3. Царе 1:1",
			"3. Цар 1:1",
			"III Книга на царете 1:1",
			"III Царства 1:1",
			"III Царств 1:1",
			"III Царе 1:1",
			"III Цар 1:1",
			"III. Книга на царете 1:1",
			"III. Царства 1:1",
			"III. Царств 1:1",
			"III. Царе 1:1",
			"III. Цар 1:1",
			"Трета книга на царете 1:1",
			"Трета книга Царства 1:1",
			"1Kgs 1:1",
			"3 Ц 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bul)", () => {
		assert.equal(p.parse("Четвърта Книга на царете 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърта Царства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърта Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърта Царе 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърта Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърта. Книга на царете 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърта. Царства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърта. Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърта. Царе 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърта. Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърто Книга на царете 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърто Царства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърто Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърто Царе 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърто Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърто. Книга на царете 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърто. Царства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърто. Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърто. Царе 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърто. Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Книга на царете 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Царства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Царе 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Книга на царете 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Царства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Царе 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV Книга на царете 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV Царства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV Царе 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV. Книга на царете 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV. Царства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV. Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV. Царе 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV. Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърта книга на царете 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвърта книга Царства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Ц 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bul)", () => {
		const samples = [
			"Четвърта Книга на царете 1:1",
			"Четвърта Царства 1:1",
			"Четвърта Царств 1:1",
			"Четвърта Царе 1:1",
			"Четвърта Цар 1:1",
			"Четвърта. Книга на царете 1:1",
			"Четвърта. Царства 1:1",
			"Четвърта. Царств 1:1",
			"Четвърта. Царе 1:1",
			"Четвърта. Цар 1:1",
			"Четвърто Книга на царете 1:1",
			"Четвърто Царства 1:1",
			"Четвърто Царств 1:1",
			"Четвърто Царе 1:1",
			"Четвърто Цар 1:1",
			"Четвърто. Книга на царете 1:1",
			"Четвърто. Царства 1:1",
			"Четвърто. Царств 1:1",
			"Четвърто. Царе 1:1",
			"Четвърто. Цар 1:1",
			"4 Книга на царете 1:1",
			"4 Царства 1:1",
			"4 Царств 1:1",
			"4 Царе 1:1",
			"4 Цар 1:1",
			"4. Книга на царете 1:1",
			"4. Царства 1:1",
			"4. Царств 1:1",
			"4. Царе 1:1",
			"4. Цар 1:1",
			"IV Книга на царете 1:1",
			"IV Царства 1:1",
			"IV Царств 1:1",
			"IV Царе 1:1",
			"IV Цар 1:1",
			"IV. Книга на царете 1:1",
			"IV. Царства 1:1",
			"IV. Царств 1:1",
			"IV. Царе 1:1",
			"IV. Цар 1:1",
			"Четвърта книга на царете 1:1",
			"Четвърта книга Царства 1:1",
			"2Kgs 1:1",
			"4 Ц 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bul)", () => {
		assert.equal(p.parse("Първа Книга на летописите 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първа Летописи 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първа Парал 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първа Лет 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първа. Книга на летописите 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първа. Летописи 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първа. Парал 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първа. Лет 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първо Книга на летописите 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първо Летописи 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първо Парал 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първо Лет 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първо. Книга на летописите 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първо. Летописи 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първо. Парал 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първо. Лет 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Книга на летописите 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Летописи 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Парал 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Лет 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Книга на летописите 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Летописи 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Парал 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Лет 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Книга на летописите 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Летописи 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Парал 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Лет 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Книга на летописите 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Летописи 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Парал 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Лет 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("или Първа книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първа книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Първа книга на летописите 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bul)", () => {
		const samples = [
			"Първа Книга на летописите 1:1",
			"Първа Летописи 1:1",
			"Първа Парал 1:1",
			"Първа Лет 1:1",
			"Първа. Книга на летописите 1:1",
			"Първа. Летописи 1:1",
			"Първа. Парал 1:1",
			"Първа. Лет 1:1",
			"Първо Книга на летописите 1:1",
			"Първо Летописи 1:1",
			"Първо Парал 1:1",
			"Първо Лет 1:1",
			"Първо. Книга на летописите 1:1",
			"Първо. Летописи 1:1",
			"Първо. Парал 1:1",
			"Първо. Лет 1:1",
			"1 Книга на летописите 1:1",
			"1 Летописи 1:1",
			"1 Парал 1:1",
			"1 Лет 1:1",
			"1. Книга на летописите 1:1",
			"1. Летописи 1:1",
			"1. Парал 1:1",
			"1. Лет 1:1",
			"I Книга на летописите 1:1",
			"I Летописи 1:1",
			"I Парал 1:1",
			"I Лет 1:1",
			"I. Книга на летописите 1:1",
			"I. Летописи 1:1",
			"I. Парал 1:1",
			"I. Лет 1:1",
			"или Първа книга Паралипоменон 1:1",
			"Първа книга Паралипоменон 1:1",
			"Първа книга на летописите 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bul)", () => {
		assert.equal(p.parse("Втора Книга на летописите 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Втора Летописи 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Втора Парал 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Втора Лет 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Втора. Книга на летописите 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Втора. Летописи 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Втора. Парал 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Втора. Лет 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Второ Книга на летописите 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Второ Летописи 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Второ Парал 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Второ Лет 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Второ. Книга на летописите 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Второ. Летописи 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Второ. Парал 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Второ. Лет 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Книга на летописите 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Летописи 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Парал 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Лет 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Книга на летописите 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Летописи 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Парал 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Лет 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Книга на летописите 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Летописи 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Парал 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Лет 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Книга на летописите 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Летописи 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Парал 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Лет 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("или Втора книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Втора книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Втора книга на летописите 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bul)", () => {
		const samples = [
			"Втора Книга на летописите 1:1",
			"Втора Летописи 1:1",
			"Втора Парал 1:1",
			"Втора Лет 1:1",
			"Втора. Книга на летописите 1:1",
			"Втора. Летописи 1:1",
			"Втора. Парал 1:1",
			"Втора. Лет 1:1",
			"Второ Книга на летописите 1:1",
			"Второ Летописи 1:1",
			"Второ Парал 1:1",
			"Второ Лет 1:1",
			"Второ. Книга на летописите 1:1",
			"Второ. Летописи 1:1",
			"Второ. Парал 1:1",
			"Второ. Лет 1:1",
			"2 Книга на летописите 1:1",
			"2 Летописи 1:1",
			"2 Парал 1:1",
			"2 Лет 1:1",
			"2. Книга на летописите 1:1",
			"2. Летописи 1:1",
			"2. Парал 1:1",
			"2. Лет 1:1",
			"II Книга на летописите 1:1",
			"II Летописи 1:1",
			"II Парал 1:1",
			"II Лет 1:1",
			"II. Книга на летописите 1:1",
			"II. Летописи 1:1",
			"II. Парал 1:1",
			"II. Лет 1:1",
			"или Втора книга Паралипоменон 1:1",
			"Втора книга Паралипоменон 1:1",
			"Втора книга на летописите 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bul)", () => {
		assert.equal(p.parse("Книга на Неемия 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неемия 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неем 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bul)", () => {
		const samples = [
			"Книга на Неемия 1:1",
			"Неемия 1:1",
			"Неем 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (bul)", () => {
		assert.equal(p.parse("Книга Естир (според Септуагинта) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Естир (според Септуагинта) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ест. Септ 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ест Септ 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (bul)", () => {
		const samples = [
			"Книга Естир (според Септуагинта) 1:1",
			"Естир (според Септуагинта) 1:1",
			"Ест. Септ 1:1",
			"Ест Септ 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bul)", () => {
		assert.equal(p.parse("Книга Естир 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Естир 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ест 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bul)", () => {
		const samples = [
			"Книга Естир 1:1",
			"Естир 1:1",
			"Esth 1:1",
			"Ест 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bul)", () => {
		assert.equal(p.parse("Книга на Иова 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Книга на Йов 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Иов 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Йов 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bul)", () => {
		const samples = [
			"Книга на Иова 1:1",
			"Книга на Йов 1:1",
			"Job 1:1",
			"Иов 1:1",
			"Йов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bul)", () => {
		assert.equal(p.parse("Псалтир 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалми 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалом 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Пс 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bul)", () => {
		const samples = [
			"Псалтир 1:1",
			"Псалми 1:1",
			"Псалом 1:1",
			"Ps 1:1",
			"Пс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (bul)", () => {
		assert.equal(p.parse("Молитвата на Азария 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("М. Аза 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("М Аза 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (bul)", () => {
		const samples = [
			"Молитвата на Азария 1:1",
			"PrAzar 1:1",
			"М. Аза 1:1",
			"М Аза 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bul)", () => {
		assert.equal(p.parse("Книга Притчи Соломонови 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Притчи Соломонови 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Притчи 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Притч 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Пр 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bul)", () => {
		const samples = [
			"Книга Притчи Соломонови 1:1",
			"Притчи Соломонови 1:1",
			"Притчи 1:1",
			"Притч 1:1",
			"Prov 1:1",
			"Пр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bul)", () => {
		assert.equal(p.parse("Книга на Еклисиаста или Проповедника 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Проповедника 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Еклисиаста 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Еклесиаст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Еклисиаст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Екл 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bul)", () => {
		const samples = [
			"Книга на Еклисиаста или Проповедника 1:1",
			"Проповедника 1:1",
			"Еклисиаста 1:1",
			"Еклесиаст 1:1",
			"Еклисиаст 1:1",
			"Eccl 1:1",
			"Екл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (bul)", () => {
		assert.equal(p.parse("Песента на тримата младежи 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("П. Мл 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("П Мл 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (bul)", () => {
		const samples = [
			"Песента на тримата младежи 1:1",
			"SgThree 1:1",
			"П. Мл 1:1",
			"П Мл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bul)", () => {
		assert.equal(p.parse("Книга Песен на Песните 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Книга Песен на Песните, от Соломона 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Песен на песните 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Пес. на песн 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Пес на песн 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("П. П 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("П П 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Пес 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bul)", () => {
		const samples = [
			"Книга Песен на Песните 1:1",
			"Книга Песен на Песните, от Соломона 1:1",
			"Песен на песните 1:1",
			"Пес. на песн 1:1",
			"Пес на песн 1:1",
			"Song 1:1",
			"П. П 1:1",
			"П П 1:1",
			"Пес 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bul)", () => {
		assert.equal(p.parse("Книга на пророк Йеремия 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Книга на пророк Еремия 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Иеремия 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Йеремия 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Еремия 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Иер 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Йер 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ер 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bul)", () => {
		const samples = [
			"Книга на пророк Йеремия 1:1",
			"Книга на пророк Еремия 1:1",
			"Иеремия 1:1",
			"Йеремия 1:1",
			"Еремия 1:1",
			"Jer 1:1",
			"Иер 1:1",
			"Йер 1:1",
			"Ер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bul)", () => {
		assert.equal(p.parse("Книга на пророк Иезекииля 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Книга на пророк Езекиил 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Иезекииля 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Йезекиил 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езекиил 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езекил 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езек 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Иез 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Йез 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bul)", () => {
		const samples = [
			"Книга на пророк Иезекииля 1:1",
			"Книга на пророк Езекиил 1:1",
			"Иезекииля 1:1",
			"Йезекиил 1:1",
			"Езекиил 1:1",
			"Езекил 1:1",
			"Ezek 1:1",
			"Езек 1:1",
			"Иез 1:1",
			"Йез 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bul)", () => {
		assert.equal(p.parse("Книга на пророк Даниила 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Книга на пророк Даниил 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Даниила 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Данаил 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Даниил 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bul)", () => {
		const samples = [
			"Книга на пророк Даниила 1:1",
			"Книга на пророк Даниил 1:1",
			"Даниила 1:1",
			"Данаил 1:1",
			"Даниил 1:1",
			"Dan 1:1",
			"Дан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bul)", () => {
		assert.equal(p.parse("Книга на пророк Осия 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Осия 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ос 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bul)", () => {
		const samples = [
			"Книга на пророк Осия 1:1",
			"Осия 1:1",
			"Hos 1:1",
			"Ос 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bul)", () => {
		assert.equal(p.parse("Книга на пророк Иоиля 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Книга на пророк Иоил 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Иоиля 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Иоил 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Йоил 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bul)", () => {
		const samples = [
			"Книга на пророк Иоиля 1:1",
			"Книга на пророк Иоил 1:1",
			"Иоиля 1:1",
			"Joel 1:1",
			"Иоил 1:1",
			"Йоил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bul)", () => {
		assert.equal(p.parse("Книга на пророк Амоса 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Книга на пророк Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амоса 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ам 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bul)", () => {
		const samples = [
			"Книга на пророк Амоса 1:1",
			"Книга на пророк Амос 1:1",
			"Амоса 1:1",
			"Amos 1:1",
			"Амос 1:1",
			"Ам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bul)", () => {
		assert.equal(p.parse("Книга на пророк Авдий 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авдий 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авд 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Книга на пророк Авдѝй 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авдия 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bul)", () => {
		const samples = [
			"Книга на пророк Авдий 1:1",
			"Авдий 1:1",
			"Obad 1:1",
			"Авд 1:1",
			"Книга на пророк Авдѝй 1:1",
			"Авдия 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bul)", () => {
		assert.equal(p.parse("Книга на пророк Иона 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Иона 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Йона 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Йон 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bul)", () => {
		const samples = [
			"Книга на пророк Иона 1:1",
			"Jonah 1:1",
			"Иона 1:1",
			"Йона 1:1",
			"Йон 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bul)", () => {
		assert.equal(p.parse("Книга на пророк Михей 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Михей 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мих 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bul)", () => {
		const samples = [
			"Книга на пророк Михей 1:1",
			"Михей 1:1",
			"Mic 1:1",
			"Мих 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bul)", () => {
		assert.equal(p.parse("Книга на пророк Наума 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Книга на пророк Наум 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Наума 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Наум 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bul)", () => {
		const samples = [
			"Книга на пророк Наума 1:1",
			"Книга на пророк Наум 1:1",
			"Наума 1:1",
			"Наум 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bul)", () => {
		assert.equal(p.parse("Книга на пророк Авакума 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Книга на пророк Авакум 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авакума 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авакум 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авак 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авк 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bul)", () => {
		const samples = [
			"Книга на пророк Авакума 1:1",
			"Книга на пророк Авакум 1:1",
			"Авакума 1:1",
			"Авакум 1:1",
			"Авак 1:1",
			"Hab 1:1",
			"Авк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bul)", () => {
		assert.equal(p.parse("Книга на пророк Софония 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Софоний 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Софония 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Соф 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bul)", () => {
		const samples = [
			"Книга на пророк Софония 1:1",
			"Софоний 1:1",
			"Софония 1:1",
			"Zeph 1:1",
			"Соф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bul)", () => {
		assert.equal(p.parse("Книга на пророк Агей 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Агей 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Аг 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bul)", () => {
		const samples = [
			"Книга на пророк Агей 1:1",
			"Агей 1:1",
			"Hag 1:1",
			"Аг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bul)", () => {
		assert.equal(p.parse("Книга на пророк Захария 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Захария 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зах 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bul)", () => {
		const samples = [
			"Книга на пророк Захария 1:1",
			"Захария 1:1",
			"Zech 1:1",
			"Зах 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bul)", () => {
		assert.equal(p.parse("Книга на пророк Малахия 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малахия 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малахи 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bul)", () => {
		const samples = [
			"Книга на пророк Малахия 1:1",
			"Малахия 1:1",
			"Mal 1:1",
			"Мал 1:1",
			"Малахи 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bul)", () => {
		assert.equal(p.parse("От Матея свето Евангелие 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Евангелие от Матей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("От Матея 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мат 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мт 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Евангелието според Матей 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bul)", () => {
		const samples = [
			"От Матея свето Евангелие 1:1",
			"Евангелие от Матей 1:1",
			"От Матея 1:1",
			"Матей 1:1",
			"Matt 1:1",
			"Мат 1:1",
			"Мт 1:1",
			"Евангелието според Матей 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bul)", () => {
		assert.equal(p.parse("От Марка свето Евангелие 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Евангелие от Марко 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("От Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марко 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Евангелието според Марк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bul)", () => {
		const samples = [
			"От Марка свето Евангелие 1:1",
			"Евангелие от Марко 1:1",
			"От Марка 1:1",
			"Марко 1:1",
			"Mark 1:1",
			"Марк 1:1",
			"Мк 1:1",
			"Евангелието според Марк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bul)", () => {
		assert.equal(p.parse("От Лука свето Евангелие 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Евангелие от Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("От Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лук 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Евангелието според Лука 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bul)", () => {
		const samples = [
			"От Лука свето Евангелие 1:1",
			"Евангелие от Лука 1:1",
			"От Лука 1:1",
			"Luke 1:1",
			"Лука 1:1",
			"Лук 1:1",
			"Лк 1:1",
			"Евангелието според Лука 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bul)", () => {
		assert.equal(p.parse("Първа Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първа. Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първо Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първо. Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първо съборно послание на св. ап. Иоана Богослова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първо съборно послание на св ап. Иоана Богослова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първо съборно послание на св. ап Иоана Богослова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първо съборно послание на св ап Иоана Богослова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първо послание на Йоан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Йоан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Йн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първа Йоан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първа. Йоан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първо Йоан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първо. Йоан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Йоан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Йоан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Йоан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първото писмо на Йоан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Първо послание на св. ап. Иоана Богослова 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bul)", () => {
		const samples = [
			"Първа Йоаново 1:1",
			"Първа. Йоаново 1:1",
			"Първо Йоаново 1:1",
			"Първо. Йоаново 1:1",
			"1 Йоаново 1:1",
			"1. Йоаново 1:1",
			"I Йоаново 1:1",
			"I. Йоаново 1:1",
			"Първо съборно послание на св. ап. Иоана Богослова 1:1",
			"Първо съборно послание на св ап. Иоана Богослова 1:1",
			"Първо съборно послание на св. ап Иоана Богослова 1:1",
			"Първо съборно послание на св ап Иоана Богослова 1:1",
			"Първо послание на Йоан 1:1",
			"1 Йоан 1:1",
			"1John 1:1",
			"1 Йн 1:1",
			"Първа Йоан 1:1",
			"Първа. Йоан 1:1",
			"Първо Йоан 1:1",
			"Първо. Йоан 1:1",
			"1. Йоан 1:1",
			"I Йоан 1:1",
			"I. Йоан 1:1",
			"Първото писмо на Йоан 1:1",
			"Първо послание на св. ап. Иоана Богослова 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bul)", () => {
		assert.equal(p.parse("Втора Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Втора. Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второ Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второ. Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второ съборно послание на св. ап. Иоана Богослова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второ съборно послание на св ап. Иоана Богослова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второ съборно послание на св. ап Иоана Богослова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второ съборно послание на св ап Иоана Богослова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второ послание на Йоан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Йоан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Йн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Втора Йоан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Втора. Йоан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второ Йоан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второ. Йоан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Йоан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Йоан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Йоан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второто писмо на Йоан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второ послание на св. ап. Иоана Богослова 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bul)", () => {
		const samples = [
			"Втора Йоаново 1:1",
			"Втора. Йоаново 1:1",
			"Второ Йоаново 1:1",
			"Второ. Йоаново 1:1",
			"2 Йоаново 1:1",
			"2. Йоаново 1:1",
			"II Йоаново 1:1",
			"II. Йоаново 1:1",
			"Второ съборно послание на св. ап. Иоана Богослова 1:1",
			"Второ съборно послание на св ап. Иоана Богослова 1:1",
			"Второ съборно послание на св. ап Иоана Богослова 1:1",
			"Второ съборно послание на св ап Иоана Богослова 1:1",
			"Второ послание на Йоан 1:1",
			"2 Йоан 1:1",
			"2John 1:1",
			"2 Йн 1:1",
			"Втора Йоан 1:1",
			"Втора. Йоан 1:1",
			"Второ Йоан 1:1",
			"Второ. Йоан 1:1",
			"2. Йоан 1:1",
			"II Йоан 1:1",
			"II. Йоан 1:1",
			"Второто писмо на Йоан 1:1",
			"Второ послание на св. ап. Иоана Богослова 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bul)", () => {
		assert.equal(p.parse("Трета Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трета. Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трето Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трето. Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трето съборно послание на св. ап. Иоана Богослова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трето съборно послание на св ап. Иоана Богослова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трето съборно послание на св. ап Иоана Богослова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трето съборно послание на св ап Иоана Богослова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трето послание на Йоан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Йоан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Йн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трета Йоан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трета. Йоан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трето Йоан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трето. Йоан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Йоан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Йоан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Йоан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третото писмо на Йоан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трето послание на св. ап. Иоана Богослова 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bul)", () => {
		const samples = [
			"Трета Йоаново 1:1",
			"Трета. Йоаново 1:1",
			"Трето Йоаново 1:1",
			"Трето. Йоаново 1:1",
			"3 Йоаново 1:1",
			"3. Йоаново 1:1",
			"III Йоаново 1:1",
			"III. Йоаново 1:1",
			"Трето съборно послание на св. ап. Иоана Богослова 1:1",
			"Трето съборно послание на св ап. Иоана Богослова 1:1",
			"Трето съборно послание на св. ап Иоана Богослова 1:1",
			"Трето съборно послание на св ап Иоана Богослова 1:1",
			"Трето послание на Йоан 1:1",
			"3 Йоан 1:1",
			"3John 1:1",
			"3 Йн 1:1",
			"Трета Йоан 1:1",
			"Трета. Йоан 1:1",
			"Трето Йоан 1:1",
			"Трето. Йоан 1:1",
			"3. Йоан 1:1",
			"III Йоан 1:1",
			"III. Йоан 1:1",
			"Третото писмо на Йоан 1:1",
			"Трето послание на св. ап. Иоана Богослова 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bul)", () => {
		assert.equal(p.parse("Деяния на светите Апостоли 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Деянията на апостолите 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Деяния на апостолите 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Апостол 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Деяния 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Д. А 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Дела 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Деян 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Д А 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Делата на апостолите 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bul)", () => {
		const samples = [
			"Деяния на светите Апостоли 1:1",
			"Деянията на апостолите 1:1",
			"Деяния на апостолите 1:1",
			"Апостол 1:1",
			"Деяния 1:1",
			"Acts 1:1",
			"Д. А 1:1",
			"Дела 1:1",
			"Деян 1:1",
			"Д А 1:1",
			"Делата на апостолите 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bul)", () => {
		assert.equal(p.parse("Послание на св. ап. Павла до Римляни 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Послание на св ап. Павла до Римляни 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Послание на св. ап Павла до Римляни 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Послание на св ап Павла до Римляни 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Послание към римляните 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("римляните 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Римляни 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Римл 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Писмото на Римляните 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bul)", () => {
		const samples = [
			"Послание на св. ап. Павла до Римляни 1:1",
			"Послание на св ап. Павла до Римляни 1:1",
			"Послание на св. ап Павла до Римляни 1:1",
			"Послание на св ап Павла до Римляни 1:1",
			"Послание към римляните 1:1",
			"римляните 1:1",
			"Римляни 1:1",
			"Римл 1:1",
			"Rom 1:1",
			"Рим 1:1",
			"Писмото на Римляните 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bul)", () => {
		assert.equal(p.parse("Първа Коринтяните 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първа Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първа Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първа. Коринтяните 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първа. Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първа. Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първо Коринтяните 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първо Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първо Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първо. Коринтяните 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първо. Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първо. Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринтяните 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринтяните 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Коринтяните 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Коринтяните 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първо послание на св. ап. Павла до Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първо послание на св ап. Павла до Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първо послание на св. ап Павла до Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първо послание на св ап Павла до Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първо послание към коринтяните 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Първото писмо до коринтяните 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bul)", () => {
		const samples = [
			"Първа Коринтяните 1:1",
			"Първа Коринтяни 1:1",
			"Първа Кор 1:1",
			"Първа. Коринтяните 1:1",
			"Първа. Коринтяни 1:1",
			"Първа. Кор 1:1",
			"Първо Коринтяните 1:1",
			"Първо Коринтяни 1:1",
			"Първо Кор 1:1",
			"Първо. Коринтяните 1:1",
			"Първо. Коринтяни 1:1",
			"Първо. Кор 1:1",
			"1 Коринтяните 1:1",
			"1 Коринтяни 1:1",
			"1 Кор 1:1",
			"1. Коринтяните 1:1",
			"1. Коринтяни 1:1",
			"1. Кор 1:1",
			"I Коринтяните 1:1",
			"I Коринтяни 1:1",
			"I Кор 1:1",
			"I. Коринтяните 1:1",
			"I. Коринтяни 1:1",
			"I. Кор 1:1",
			"Първо послание на св. ап. Павла до Коринтяни 1:1",
			"Първо послание на св ап. Павла до Коринтяни 1:1",
			"Първо послание на св. ап Павла до Коринтяни 1:1",
			"Първо послание на св ап Павла до Коринтяни 1:1",
			"Първо послание към коринтяните 1:1",
			"1Cor 1:1",
			"Първото писмо до коринтяните 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bul)", () => {
		assert.equal(p.parse("Втора Коринтяните 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Втора Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Втора Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Втора. Коринтяните 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Втора. Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Втора. Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второ Коринтяните 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второ Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второ Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второ. Коринтяните 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второ. Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второ. Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринтяните 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринтяните 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Коринтяните 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Коринтяните 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второ послание на св. ап. Павла до Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второ послание на св ап. Павла до Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второ послание на св. ап Павла до Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второ послание на св ап Павла до Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второ послание към коринтяните 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второто писмо до коринтяните 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bul)", () => {
		const samples = [
			"Втора Коринтяните 1:1",
			"Втора Коринтяни 1:1",
			"Втора Кор 1:1",
			"Втора. Коринтяните 1:1",
			"Втора. Коринтяни 1:1",
			"Втора. Кор 1:1",
			"Второ Коринтяните 1:1",
			"Второ Коринтяни 1:1",
			"Второ Кор 1:1",
			"Второ. Коринтяните 1:1",
			"Второ. Коринтяни 1:1",
			"Второ. Кор 1:1",
			"2 Коринтяните 1:1",
			"2 Коринтяни 1:1",
			"2 Кор 1:1",
			"2. Коринтяните 1:1",
			"2. Коринтяни 1:1",
			"2. Кор 1:1",
			"II Коринтяните 1:1",
			"II Коринтяни 1:1",
			"II Кор 1:1",
			"II. Коринтяните 1:1",
			"II. Коринтяни 1:1",
			"II. Кор 1:1",
			"Второ послание на св. ап. Павла до Коринтяни 1:1",
			"Второ послание на св ап. Павла до Коринтяни 1:1",
			"Второ послание на св. ап Павла до Коринтяни 1:1",
			"Второ послание на св ап Павла до Коринтяни 1:1",
			"Второ послание към коринтяните 1:1",
			"2Cor 1:1",
			"Второто писмо до коринтяните 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bul)", () => {
		assert.equal(p.parse("Послание на св. ап. Павла до Галатяни 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Послание на св ап. Павла до Галатяни 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Послание на св. ап Павла до Галатяни 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Послание на св ап Павла до Галатяни 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Послание към галатяните 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галатяните 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галатяни 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Писмото до галатяните 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bul)", () => {
		const samples = [
			"Послание на св. ап. Павла до Галатяни 1:1",
			"Послание на св ап. Павла до Галатяни 1:1",
			"Послание на св. ап Павла до Галатяни 1:1",
			"Послание на св ап Павла до Галатяни 1:1",
			"Послание към галатяните 1:1",
			"Галатяните 1:1",
			"Галатяни 1:1",
			"Gal 1:1",
			"Гал 1:1",
			"Писмото до галатяните 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bul)", () => {
		assert.equal(p.parse("Послание на св. ап. Павла до Ефесяни 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Послание на св ап. Павла до Ефесяни 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Послание на св. ап Павла до Ефесяни 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Послание на св ап Павла до Ефесяни 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Послание към ефесяните 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ефесяните 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ефесяни 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Еф 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Писмото до ефесяните 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bul)", () => {
		const samples = [
			"Послание на св. ап. Павла до Ефесяни 1:1",
			"Послание на св ап. Павла до Ефесяни 1:1",
			"Послание на св. ап Павла до Ефесяни 1:1",
			"Послание на св ап Павла до Ефесяни 1:1",
			"Послание към ефесяните 1:1",
			"Ефесяните 1:1",
			"Ефесяни 1:1",
			"Eph 1:1",
			"Еф 1:1",
			"Писмото до ефесяните 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bul)", () => {
		assert.equal(p.parse("Послание на св. ап. Павла до Филипяни 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Послание на св ап. Павла до Филипяни 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Послание на св. ап Павла до Филипяни 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Послание на св ап Павла до Филипяни 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Послание към филипяните 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филипяните 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филипяни 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Фил 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Писмото до филипяните 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bul)", () => {
		const samples = [
			"Послание на св. ап. Павла до Филипяни 1:1",
			"Послание на св ап. Павла до Филипяни 1:1",
			"Послание на св. ап Павла до Филипяни 1:1",
			"Послание на св ап Павла до Филипяни 1:1",
			"Послание към филипяните 1:1",
			"Филипяните 1:1",
			"Филипяни 1:1",
			"Phil 1:1",
			"Фил 1:1",
			"Писмото до филипяните 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bul)", () => {
		assert.equal(p.parse("Послание на св. ап. Павла до Колосяни 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Послание на св ап. Павла до Колосяни 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Послание на св. ап Павла до Колосяни 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Послание на св ап Павла до Колосяни 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Послание към колосяните 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колосяните 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колосяни 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Писмото до колосяните 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bul)", () => {
		const samples = [
			"Послание на св. ап. Павла до Колосяни 1:1",
			"Послание на св ап. Павла до Колосяни 1:1",
			"Послание на св. ап Павла до Колосяни 1:1",
			"Послание на св ап Павла до Колосяни 1:1",
			"Послание към колосяните 1:1",
			"Колосяните 1:1",
			"Колосяни 1:1",
			"Col 1:1",
			"Кол 1:1",
			"Писмото до колосяните 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bul)", () => {
		assert.equal(p.parse("Първа Солунците 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първа Солуняни 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първа Солунци 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първа Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първа. Солунците 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първа. Солуняни 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първа. Солунци 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първа. Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо Солунците 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо Солуняни 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо Солунци 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо. Солунците 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо. Солуняни 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо. Солунци 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо. Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Солунците 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Солуняни 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Солунци 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Солунците 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Солуняни 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Солунци 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Солунците 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Солуняни 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Солунци 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Солунците 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Солуняни 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Солунци 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо послание на св. ап. Павла до Солуняни 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо послание на св ап. Павла до Солуняни 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо послание на св. ап Павла до Солуняни 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо послание на св ап Павла до Солуняни 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първо послание към солунците 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Първото писмо до солунците 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bul)", () => {
		const samples = [
			"Първа Солунците 1:1",
			"Първа Солуняни 1:1",
			"Първа Солунци 1:1",
			"Първа Сол 1:1",
			"Първа. Солунците 1:1",
			"Първа. Солуняни 1:1",
			"Първа. Солунци 1:1",
			"Първа. Сол 1:1",
			"Първо Солунците 1:1",
			"Първо Солуняни 1:1",
			"Първо Солунци 1:1",
			"Първо Сол 1:1",
			"Първо. Солунците 1:1",
			"Първо. Солуняни 1:1",
			"Първо. Солунци 1:1",
			"Първо. Сол 1:1",
			"1 Солунците 1:1",
			"1 Солуняни 1:1",
			"1 Солунци 1:1",
			"1 Сол 1:1",
			"1. Солунците 1:1",
			"1. Солуняни 1:1",
			"1. Солунци 1:1",
			"1. Сол 1:1",
			"I Солунците 1:1",
			"I Солуняни 1:1",
			"I Солунци 1:1",
			"I Сол 1:1",
			"I. Солунците 1:1",
			"I. Солуняни 1:1",
			"I. Солунци 1:1",
			"I. Сол 1:1",
			"Първо послание на св. ап. Павла до Солуняни 1:1",
			"Първо послание на св ап. Павла до Солуняни 1:1",
			"Първо послание на св. ап Павла до Солуняни 1:1",
			"Първо послание на св ап Павла до Солуняни 1:1",
			"Първо послание към солунците 1:1",
			"1Thess 1:1",
			"Първото писмо до солунците 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bul)", () => {
		assert.equal(p.parse("Втора Солунците 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Втора Солуняни 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Втора Солунци 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Втора Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Втора. Солунците 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Втора. Солуняни 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Втора. Солунци 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Втора. Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ Солунците 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ Солуняни 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ Солунци 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ. Солунците 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ. Солуняни 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ. Солунци 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ. Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Солунците 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Солуняни 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Солунци 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Солунците 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Солуняни 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Солунци 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Солунците 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Солуняни 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Солунци 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Солунците 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Солуняни 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Солунци 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ послание на св. ап. Павла до Солуняни 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ послание на св ап. Павла до Солуняни 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ послание на св. ап Павла до Солуняни 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ послание на св ап Павла до Солуняни 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второ послание към солунците 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второто писмо до солунците 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bul)", () => {
		const samples = [
			"Втора Солунците 1:1",
			"Втора Солуняни 1:1",
			"Втора Солунци 1:1",
			"Втора Сол 1:1",
			"Втора. Солунците 1:1",
			"Втора. Солуняни 1:1",
			"Втора. Солунци 1:1",
			"Втора. Сол 1:1",
			"Второ Солунците 1:1",
			"Второ Солуняни 1:1",
			"Второ Солунци 1:1",
			"Второ Сол 1:1",
			"Второ. Солунците 1:1",
			"Второ. Солуняни 1:1",
			"Второ. Солунци 1:1",
			"Второ. Сол 1:1",
			"2 Солунците 1:1",
			"2 Солуняни 1:1",
			"2 Солунци 1:1",
			"2 Сол 1:1",
			"2. Солунците 1:1",
			"2. Солуняни 1:1",
			"2. Солунци 1:1",
			"2. Сол 1:1",
			"II Солунците 1:1",
			"II Солуняни 1:1",
			"II Солунци 1:1",
			"II Сол 1:1",
			"II. Солунците 1:1",
			"II. Солуняни 1:1",
			"II. Солунци 1:1",
			"II. Сол 1:1",
			"Второ послание на св. ап. Павла до Солуняни 1:1",
			"Второ послание на св ап. Павла до Солуняни 1:1",
			"Второ послание на св. ап Павла до Солуняни 1:1",
			"Второ послание на св ап Павла до Солуняни 1:1",
			"Второ послание към солунците 1:1",
			"2Thess 1:1",
			"Второто писмо до солунците 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bul)", () => {
		assert.equal(p.parse("Първа Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първа Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първа. Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първа. Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първо Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първо Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първо. Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първо. Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първо послание на св. ап. Павла до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първо послание на св ап. Павла до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първо послание на св. ап Павла до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първо послание на св ап Павла до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първо послание към Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Първото писмо до Тимотей 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bul)", () => {
		const samples = [
			"Първа Тимотей 1:1",
			"Първа Тим 1:1",
			"Първа. Тимотей 1:1",
			"Първа. Тим 1:1",
			"Първо Тимотей 1:1",
			"Първо Тим 1:1",
			"Първо. Тимотей 1:1",
			"Първо. Тим 1:1",
			"1 Тимотей 1:1",
			"1 Тим 1:1",
			"1. Тимотей 1:1",
			"1. Тим 1:1",
			"I Тимотей 1:1",
			"I Тим 1:1",
			"I. Тимотей 1:1",
			"I. Тим 1:1",
			"Първо послание на св. ап. Павла до Тимотея 1:1",
			"Първо послание на св ап. Павла до Тимотея 1:1",
			"Първо послание на св. ап Павла до Тимотея 1:1",
			"Първо послание на св ап Павла до Тимотея 1:1",
			"Първо послание към Тимотей 1:1",
			"1Tim 1:1",
			"Първото писмо до Тимотей 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bul)", () => {
		assert.equal(p.parse("Втора Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Втора Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Втора. Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Втора. Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Второ Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Второ Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Второ. Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Второ. Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Второ послание на св. ап. Павла до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Второ послание на св ап. Павла до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Второ послание на св. ап Павла до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Второ послание на св ап Павла до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Второ послание към Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Второто писмо до Тимотей 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bul)", () => {
		const samples = [
			"Втора Тимотей 1:1",
			"Втора Тим 1:1",
			"Втора. Тимотей 1:1",
			"Втора. Тим 1:1",
			"Второ Тимотей 1:1",
			"Второ Тим 1:1",
			"Второ. Тимотей 1:1",
			"Второ. Тим 1:1",
			"2 Тимотей 1:1",
			"2 Тим 1:1",
			"2. Тимотей 1:1",
			"2. Тим 1:1",
			"II Тимотей 1:1",
			"II Тим 1:1",
			"II. Тимотей 1:1",
			"II. Тим 1:1",
			"Второ послание на св. ап. Павла до Тимотея 1:1",
			"Второ послание на св ап. Павла до Тимотея 1:1",
			"Второ послание на св. ап Павла до Тимотея 1:1",
			"Второ послание на св ап Павла до Тимотея 1:1",
			"Второ послание към Тимотей 1:1",
			"2Tim 1:1",
			"Второто писмо до Тимотей 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bul)", () => {
		assert.equal(p.parse("Послание на св. ап. Павла до Тита 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Послание на св ап. Павла до Тита 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Послание на св. ап Павла до Тита 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Послание на св ап Павла до Тита 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Послание към Тит 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Писмото до Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bul)", () => {
		const samples = [
			"Послание на св. ап. Павла до Тита 1:1",
			"Послание на св ап. Павла до Тита 1:1",
			"Послание на св. ап Павла до Тита 1:1",
			"Послание на св ап Павла до Тита 1:1",
			"Послание към Тит 1:1",
			"Titus 1:1",
			"Тит 1:1",
			"Писмото до Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bul)", () => {
		assert.equal(p.parse("Послание на св. ап. Павла до Филимона 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Послание на св ап. Павла до Филимона 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Послание на св. ап Павла до Филимона 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Послание на св ап Павла до Филимона 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Послание към Филимон 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филимон 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филим 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Писмото до Филимон 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bul)", () => {
		const samples = [
			"Послание на св. ап. Павла до Филимона 1:1",
			"Послание на св ап. Павла до Филимона 1:1",
			"Послание на св. ап Павла до Филимона 1:1",
			"Послание на св ап Павла до Филимона 1:1",
			"Послание към Филимон 1:1",
			"Филимон 1:1",
			"Филим 1:1",
			"Phlm 1:1",
			"Флм 1:1",
			"Писмото до Филимон 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bul)", () => {
		assert.equal(p.parse("Послание на св. ап. Павла до Евреите 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Послание на св ап. Павла до Евреите 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Послание на св. ап Павла до Евреите 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Послание на св ап Павла до Евреите 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Послание към евреите 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евреите 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евреи 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Писмото до евреите 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bul)", () => {
		const samples = [
			"Послание на св. ап. Павла до Евреите 1:1",
			"Послание на св ап. Павла до Евреите 1:1",
			"Послание на св. ап Павла до Евреите 1:1",
			"Послание на св ап Павла до Евреите 1:1",
			"Послание към евреите 1:1",
			"Евреите 1:1",
			"Евреи 1:1",
			"Heb 1:1",
			"Евр 1:1",
			"Писмото до евреите 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bul)", () => {
		assert.equal(p.parse("Съборно послание на св. ап. Иакова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Съборно послание на св ап. Иакова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Съборно послание на св. ап Иакова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Съборно послание на св ап Иакова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Послание на Яков 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Яков 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Иак 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Як 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Писмото на Яков 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bul)", () => {
		const samples = [
			"Съборно послание на св. ап. Иакова 1:1",
			"Съборно послание на св ап. Иакова 1:1",
			"Съборно послание на св. ап Иакова 1:1",
			"Съборно послание на св ап Иакова 1:1",
			"Послание на Яков 1:1",
			"Яков 1:1",
			"Jas 1:1",
			"Иак 1:1",
			"Як 1:1",
			"Писмото на Яков 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bul)", () => {
		assert.equal(p.parse("Първа Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първа Петър 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първа Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първа Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първа. Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първа. Петър 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първа. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първа. Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо Петър 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо. Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо. Петър 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо. Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петър 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петър 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Петър 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Петър 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо съборно послание на св. ап. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо съборно послание на св ап. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо съборно послание на св. ап Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо съборно послание на св ап Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първо послание на Петър 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Първото писмо на Петър 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bul)", () => {
		const samples = [
			"Първа Петрово 1:1",
			"Първа Петър 1:1",
			"Първа Петр 1:1",
			"Първа Пет 1:1",
			"Първа. Петрово 1:1",
			"Първа. Петър 1:1",
			"Първа. Петр 1:1",
			"Първа. Пет 1:1",
			"Първо Петрово 1:1",
			"Първо Петър 1:1",
			"Първо Петр 1:1",
			"Първо Пет 1:1",
			"Първо. Петрово 1:1",
			"Първо. Петър 1:1",
			"Първо. Петр 1:1",
			"Първо. Пет 1:1",
			"1 Петрово 1:1",
			"1 Петър 1:1",
			"1 Петр 1:1",
			"1 Пет 1:1",
			"1. Петрово 1:1",
			"1. Петър 1:1",
			"1. Петр 1:1",
			"1. Пет 1:1",
			"I Петрово 1:1",
			"I Петър 1:1",
			"I Петр 1:1",
			"I Пет 1:1",
			"I. Петрово 1:1",
			"I. Петър 1:1",
			"I. Петр 1:1",
			"I. Пет 1:1",
			"Първо съборно послание на св. ап. Петра 1:1",
			"Първо съборно послание на св ап. Петра 1:1",
			"Първо съборно послание на св. ап Петра 1:1",
			"Първо съборно послание на св ап Петра 1:1",
			"Първо послание на Петър 1:1",
			"1Pet 1:1",
			"Първото писмо на Петър 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bul)", () => {
		assert.equal(p.parse("Втора Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Втора Петър 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Втора Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Втора Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Втора. Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Втора. Петър 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Втора. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Втора. Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ Петър 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ. Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ. Петър 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ. Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петър 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петър 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Петър 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Петър 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ съборно послание на св. ап. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ съборно послание на св ап. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ съборно послание на св. ап Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ съборно послание на св ап Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второ послание на Петър 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второто писмо на Петър 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bul)", () => {
		const samples = [
			"Втора Петрово 1:1",
			"Втора Петър 1:1",
			"Втора Петр 1:1",
			"Втора Пет 1:1",
			"Втора. Петрово 1:1",
			"Втора. Петър 1:1",
			"Втора. Петр 1:1",
			"Втора. Пет 1:1",
			"Второ Петрово 1:1",
			"Второ Петър 1:1",
			"Второ Петр 1:1",
			"Второ Пет 1:1",
			"Второ. Петрово 1:1",
			"Второ. Петър 1:1",
			"Второ. Петр 1:1",
			"Второ. Пет 1:1",
			"2 Петрово 1:1",
			"2 Петър 1:1",
			"2 Петр 1:1",
			"2 Пет 1:1",
			"2. Петрово 1:1",
			"2. Петър 1:1",
			"2. Петр 1:1",
			"2. Пет 1:1",
			"II Петрово 1:1",
			"II Петър 1:1",
			"II Петр 1:1",
			"II Пет 1:1",
			"II. Петрово 1:1",
			"II. Петър 1:1",
			"II. Петр 1:1",
			"II. Пет 1:1",
			"Второ съборно послание на св. ап. Петра 1:1",
			"Второ съборно послание на св ап. Петра 1:1",
			"Второ съборно послание на св. ап Петра 1:1",
			"Второ съборно послание на св ап Петра 1:1",
			"Второ послание на Петър 1:1",
			"2Pet 1:1",
			"Второто писмо на Петър 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bul)", () => {
		assert.equal(p.parse("Съборно послание на св. ап. Иуда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Съборно послание на св ап. Иуда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Съборно послание на св. ап Иуда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Съборно послание на св ап Иуда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Послание на Юда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуд 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Юда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Писмото на Юда 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bul)", () => {
		const samples = [
			"Съборно послание на св. ап. Иуда 1:1",
			"Съборно послание на св ап. Иуда 1:1",
			"Съборно послание на св. ап Иуда 1:1",
			"Съборно послание на св ап Иуда 1:1",
			"Послание на Юда 1:1",
			"Jude 1:1",
			"Иуд 1:1",
			"Юда 1:1",
			"Писмото на Юда 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (bul)", () => {
		assert.equal(p.parse("Книга на Товита 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Книга за Тобия 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Книга на Товит 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Товита 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Тобия 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Товит 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Тов 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (bul)", () => {
		const samples = [
			"Книга на Товита 1:1",
			"Книга за Тобия 1:1",
			"Книга на Товит 1:1",
			"Товита 1:1",
			"Тобия 1:1",
			"Товит 1:1",
			"Tob 1:1",
			"Тов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (bul)", () => {
		assert.equal(p.parse("Книга за Юдита 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Книга Иудит 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Иудит 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Юдит 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Юд 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (bul)", () => {
		const samples = [
			"Книга за Юдита 1:1",
			"Книга Иудит 1:1",
			"Иудит 1:1",
			"Юдит 1:1",
			"Jdt 1:1",
			"Юд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (bul)", () => {
		assert.equal(p.parse("Книга на пророк Варуха 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Книга на Барух 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Варуха 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Варух 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Вар 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (bul)", () => {
		const samples = [
			"Книга на пророк Варуха 1:1",
			"Книга на Барух 1:1",
			"Варуха 1:1",
			"Варух 1:1",
			"Bar 1:1",
			"Вар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (bul)", () => {
		assert.equal(p.parse("Сусана 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Сус 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (bul)", () => {
		const samples = [
			"Сусана 1:1",
			"Sus 1:1",
			"Сус 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (bul)", () => {
		assert.equal(p.parse("Първа Макавеи 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Първа. Макавеи 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Първо Макавеи 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Първо. Макавеи 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Макавеи 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Макавеи 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Макавеи 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Макавеи 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Първа книга на Макавеите 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Първа книга Макавейска 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Мак 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (bul)", () => {
		const samples = [
			"Първа Макавеи 1:1",
			"Първа. Макавеи 1:1",
			"Първо Макавеи 1:1",
			"Първо. Макавеи 1:1",
			"1 Макавеи 1:1",
			"1. Макавеи 1:1",
			"I Макавеи 1:1",
			"I. Макавеи 1:1",
			"Първа книга на Макавеите 1:1",
			"Първа книга Макавейска 1:1",
			"1 Мак 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (bul)", () => {
		assert.equal(p.parse("Втора Макавеи 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Втора. Макавеи 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Второ Макавеи 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Второ. Макавеи 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Макавеи 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Макавеи 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Макавеи 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Макавеи 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Втора книга на Макавеите 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Втора книга Макавейска 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Мак 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (bul)", () => {
		const samples = [
			"Втора Макавеи 1:1",
			"Втора. Макавеи 1:1",
			"Второ Макавеи 1:1",
			"Второ. Макавеи 1:1",
			"2 Макавеи 1:1",
			"2. Макавеи 1:1",
			"II Макавеи 1:1",
			"II. Макавеи 1:1",
			"Втора книга на Макавеите 1:1",
			"Втора книга Макавейска 1:1",
			"2 Мак 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (bul)", () => {
		assert.equal(p.parse("Трета Макавеи 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трета. Макавеи 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трето Макавеи 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трето. Макавеи 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Макавеи 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Макавеи 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Макавеи 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Макавеи 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трето книга на Макавеите 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трета книга Макавейска 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Мак 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (bul)", () => {
		const samples = [
			"Трета Макавеи 1:1",
			"Трета. Макавеи 1:1",
			"Трето Макавеи 1:1",
			"Трето. Макавеи 1:1",
			"3 Макавеи 1:1",
			"3. Макавеи 1:1",
			"III Макавеи 1:1",
			"III. Макавеи 1:1",
			"Трето книга на Макавеите 1:1",
			"Трета книга Макавейска 1:1",
			"3 Мак 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (bul)", () => {
		assert.equal(p.parse("Четвърта Макавеи 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Четвърта. Макавеи 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Четвърто Макавеи 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Четвърто. Макавеи 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Макавеи 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Макавеи 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Макавеи 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Макавеи 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Четвърта книга на Макавеите 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Мак 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (bul)", () => {
		const samples = [
			"Четвърта Макавеи 1:1",
			"Четвърта. Макавеи 1:1",
			"Четвърто Макавеи 1:1",
			"Четвърто. Макавеи 1:1",
			"4 Макавеи 1:1",
			"4. Макавеи 1:1",
			"IV Макавеи 1:1",
			"IV. Макавеи 1:1",
			"Четвърта книга на Макавеите 1:1",
			"4 Мак 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek,Ezra (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek,Ezra (bul)", () => {
		assert.equal(p.parse("Ез 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek,Ezra (bul)", () => {
		const samples = [
			"Ез 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab,Obad (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab,Obad (bul)", () => {
		assert.equal(p.parse("Ав 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab,Obad (bul)", () => {
		const samples = [
			"Ав 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (bul)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (bul)", () => {
		assert.equal(p.parse("Titus 1:1, глава 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 глава 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, глави 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 глави 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, гл 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 гл 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (bul)", () => {
		assert.equal(p.parse("Exod 1:1 ст 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm ст 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (bul)", () => {
		assert.equal(p.parse("Exod 1:1 и 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 и 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (bul)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (bul)", () => {
		assert.equal(p.parse("Rev 3и сл, 4:2и сл").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (bul)", () => {
		assert.deepEqual(p.parse("Lev 1 (ERV)").osis_and_translations(), [["Lev.1","ERV"]]);
		assert.deepEqual(p.parse("Lev 1 (BPB)").osis_and_translations(), [["Lev.1","BPB"]]);
	});
});
describe("Parser helper should handle book ranges (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bul)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Първа Йоаново - Трета Йоаново").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Първа Йоаново – Трета Йоаново").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Първа Йоаново — Трета Йоаново").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (bul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (bul)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
