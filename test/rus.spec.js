import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/rus.js";

describe("Localized book John (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (rus)", () => {
		assert.equal(p.parse("От Иоанна святое благовествование 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Иоанн 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Иоанна 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Евангелие от Иоанна 1:1").osis(), "John.1.1");
		assert.equal(p.parse("От Иоанна 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Иохан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ин 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (rus)", () => {
		const samples = [
			"От Иоанна святое благовествование 1:1",
			"Иоанн 1:1",
			"Иоанна 1:1",
			"Евангелие от Иоанна 1:1",
			"От Иоанна 1:1",
			"Иохан 1:1",
			"John 1:1",
			"Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (rus)", () => {
		assert.equal(p.parse("Книга Бытия 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Начало 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Бытие 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Быт 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Нач 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (rus)", () => {
		const samples = [
			"Книга Бытия 1:1",
			"Начало 1:1",
			"Бытие 1:1",
			"Gen 1:1",
			"Быт 1:1",
			"Нач 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (rus)", () => {
		assert.equal(p.parse("Книга Исход 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Исход 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Исх 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (rus)", () => {
		const samples = [
			"Книга Исход 1:1",
			"Исход 1:1",
			"Exod 1:1",
			"Исх 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (rus)", () => {
		assert.equal(p.parse("Виле и драконе 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Бел и Дракон 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Беле 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Бел 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (rus)", () => {
		const samples = [
			"Виле и драконе 1:1",
			"Бел и Дракон 1:1",
			"Беле 1:1",
			"Bel 1:1",
			"Бел 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (rus)", () => {
		assert.equal(p.parse("Книга Левит 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Левит 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лев 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (rus)", () => {
		const samples = [
			"Книга Левит 1:1",
			"Левит 1:1",
			"Lev 1:1",
			"Лев 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (rus)", () => {
		assert.equal(p.parse("Книга Чисел 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Числа 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Чис 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (rus)", () => {
		const samples = [
			"Книга Чисел 1:1",
			"Числа 1:1",
			"Num 1:1",
			"Чис 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (rus)", () => {
		assert.equal(p.parse("Премудрости Иисуса, сына Сирахова 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Премудрость Сираха 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ekkleziastik 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Сирахова 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Сир 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Книга Премудрости Иисуса, сына Сирахова 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (rus)", () => {
		const samples = [
			"Премудрости Иисуса, сына Сирахова 1:1",
			"Премудрость Сираха 1:1",
			"Ekkleziastik 1:1",
			"Сирахова 1:1",
			"Sir 1:1",
			"Сир 1:1",
			"Книга Премудрости Иисуса, сына Сирахова 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (rus)", () => {
		assert.equal(p.parse("Премудрости Соломона 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Прем 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Книга Премудрости Соломона 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (rus)", () => {
		const samples = [
			"Премудрости Соломона 1:1",
			"Прем 1:1",
			"Wis 1:1",
			"Книга Премудрости Соломона 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (rus)", () => {
		assert.equal(p.parse("Плач Иеремии 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плач 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (rus)", () => {
		const samples = [
			"Плач Иеремии 1:1",
			"Плач 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (rus)", () => {
		assert.equal(p.parse("Послание Иеремии 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (rus)", () => {
		const samples = [
			"Послание Иеремии 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (rus)", () => {
		assert.equal(p.parse("Откровение 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Откр 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Отк 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Апокалипсис 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Откровение ап. Иоанна Богослова (Апокалипсис) 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (rus)", () => {
		const samples = [
			"Откровение 1:1",
			"Откр 1:1",
			"Rev 1:1",
			"Отк 1:1",
			"Апокалипсис 1:1",
			"Откровение ап. Иоанна Богослова (Апокалипсис) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (rus)", () => {
		assert.equal(p.parse("Молитва Манассии 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (rus)", () => {
		const samples = [
			"Молитва Манассии 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (rus)", () => {
		assert.equal(p.parse("Второзаконие 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Втор 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (rus)", () => {
		const samples = [
			"Второзаконие 1:1",
			"Deut 1:1",
			"Втор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (rus)", () => {
		assert.equal(p.parse("Книга Иисуса Навина 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Иисуса Навина 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Иисус Навин 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Иешуа 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Навин 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Иеш 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Нав 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (rus)", () => {
		const samples = [
			"Книга Иисуса Навина 1:1",
			"Иисуса Навина 1:1",
			"Иисус Навин 1:1",
			"Иешуа 1:1",
			"Навин 1:1",
			"Josh 1:1",
			"Иеш 1:1",
			"Нав 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (rus)", () => {
		assert.equal(p.parse("Книга Судей Израилевых 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Книга Судей 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Судей 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Судьи 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Суд 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (rus)", () => {
		const samples = [
			"Книга Судей Израилевых 1:1",
			"Книга Судей 1:1",
			"Судей 1:1",
			"Судьи 1:1",
			"Judg 1:1",
			"Суд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (rus)", () => {
		assert.equal(p.parse("Книга Руфи 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Руфь 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Руф 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (rus)", () => {
		const samples = [
			"Книга Руфи 1:1",
			"Ruth 1:1",
			"Руфь 1:1",
			"Рут 1:1",
			"Руф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (rus)", () => {
		assert.equal(p.parse("2 Ездры 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2 Езд 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2я Ездры 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2я. Ездры 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2-я Ездры 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2-я. Ездры 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2е Ездры 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2е. Ездры 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2-е Ездры 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2-е. Ездры 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2. Ездры 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Вторая книга Ездры 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (rus)", () => {
		const samples = [
			"2 Ездры 1:1",
			"2 Езд 1:1",
			"1Esd 1:1",
			"2я Ездры 1:1",
			"2я. Ездры 1:1",
			"2-я Ездры 1:1",
			"2-я. Ездры 1:1",
			"2е Ездры 1:1",
			"2е. Ездры 1:1",
			"2-е Ездры 1:1",
			"2-е. Ездры 1:1",
			"2. Ездры 1:1",
			"Вторая книга Ездры 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (rus)", () => {
		assert.equal(p.parse("3 Ездры 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3 Езд 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3я Ездры 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3я. Ездры 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3-я Ездры 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3-я. Ездры 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3е Ездры 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3е. Ездры 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3-е Ездры 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3-е. Ездры 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3. Ездры 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Третья книга Ездры 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (rus)", () => {
		const samples = [
			"3 Ездры 1:1",
			"3 Езд 1:1",
			"2Esd 1:1",
			"3я Ездры 1:1",
			"3я. Ездры 1:1",
			"3-я Ездры 1:1",
			"3-я. Ездры 1:1",
			"3е Ездры 1:1",
			"3е. Ездры 1:1",
			"3-е Ездры 1:1",
			"3-е. Ездры 1:1",
			"3. Ездры 1:1",
			"Третья книга Ездры 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (rus)", () => {
		assert.equal(p.parse("Ездры 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Первая Ездры 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Книга Ездры 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("1 Езд 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ездра 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Узайр 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езд 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Первая книга Ездры 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Эзра 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (rus)", () => {
		const samples = [
			"Ездры 1:1",
			"Первая Ездры 1:1",
			"Книга Ездры 1:1",
			"1 Езд 1:1",
			"Ездра 1:1",
			"Узайр 1:1",
			"Ezra 1:1",
			"Езд 1:1",
			"Первая книга Ездры 1:1",
			"Эзра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (rus)", () => {
		assert.equal(p.parse("Книга пророка Исаии 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Исаии 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Исаия 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Исаи 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ис 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Исайя 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (rus)", () => {
		const samples = [
			"Книга пророка Исаии 1:1",
			"Исаии 1:1",
			"Исаия 1:1",
			"Исаи 1:1",
			"Isa 1:1",
			"Ис 1:1",
			"Исайя 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (rus)", () => {
		assert.equal(p.parse("1я Книга Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1я Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1я. Книга Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1я. Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-я Книга Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-я Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-я. Книга Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-я. Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1е Книга Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1е Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1е. Книга Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1е. Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е Книга Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е. Книга Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е. Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Книга Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Книга Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1я Самуила 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1я. Самуила 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-я Самуила 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-я. Самуила 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1е Самуила 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1е. Самуила 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е Самуила 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е. Самуила 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Самуила 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Самуила 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Цар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Первая книга Царств 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Царств 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (rus)", () => {
		const samples = [
			"1я Книга Царств 1:1",
			"1я Царств 1:1",
			"1я. Книга Царств 1:1",
			"1я. Царств 1:1",
			"1-я Книга Царств 1:1",
			"1-я Царств 1:1",
			"1-я. Книга Царств 1:1",
			"1-я. Царств 1:1",
			"1е Книга Царств 1:1",
			"1е Царств 1:1",
			"1е. Книга Царств 1:1",
			"1е. Царств 1:1",
			"1-е Книга Царств 1:1",
			"1-е Царств 1:1",
			"1-е. Книга Царств 1:1",
			"1-е. Царств 1:1",
			"1 Книга Царств 1:1",
			"1 Царств 1:1",
			"1. Книга Царств 1:1",
			"1. Царств 1:1",
			"1я Самуила 1:1",
			"1я. Самуила 1:1",
			"1-я Самуила 1:1",
			"1-я. Самуила 1:1",
			"1е Самуила 1:1",
			"1е. Самуила 1:1",
			"1-е Самуила 1:1",
			"1-е. Самуила 1:1",
			"1 Самуила 1:1",
			"1. Самуила 1:1",
			"1 Цар 1:1",
			"1Sam 1:1",
			"Первая книга Царств 1:1",
			"I Царств 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (rus)", () => {
		assert.equal(p.parse("2я Книга Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2я Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2я. Книга Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2я. Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-я Книга Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-я Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-я. Книга Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-я. Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2е Книга Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2е Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2е. Книга Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2е. Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е Книга Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е. Книга Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е. Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Книга Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Книга Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2я Самуила 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2я. Самуила 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-я Самуила 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-я. Самуила 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2е Самуила 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2е. Самуила 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е Самуила 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е. Самуила 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Самуила 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Самуила 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Цар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Вторая книга Царств 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Царств 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (rus)", () => {
		const samples = [
			"2я Книга Царств 1:1",
			"2я Царств 1:1",
			"2я. Книга Царств 1:1",
			"2я. Царств 1:1",
			"2-я Книга Царств 1:1",
			"2-я Царств 1:1",
			"2-я. Книга Царств 1:1",
			"2-я. Царств 1:1",
			"2е Книга Царств 1:1",
			"2е Царств 1:1",
			"2е. Книга Царств 1:1",
			"2е. Царств 1:1",
			"2-е Книга Царств 1:1",
			"2-е Царств 1:1",
			"2-е. Книга Царств 1:1",
			"2-е. Царств 1:1",
			"2 Книга Царств 1:1",
			"2 Царств 1:1",
			"2. Книга Царств 1:1",
			"2. Царств 1:1",
			"2я Самуила 1:1",
			"2я. Самуила 1:1",
			"2-я Самуила 1:1",
			"2-я. Самуила 1:1",
			"2е Самуила 1:1",
			"2е. Самуила 1:1",
			"2-е Самуила 1:1",
			"2-е. Самуила 1:1",
			"2 Самуила 1:1",
			"2. Самуила 1:1",
			"2 Цар 1:1",
			"2Sam 1:1",
			"Вторая книга Царств 1:1",
			"II Царств 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (rus)", () => {
		assert.equal(p.parse("3я Книга Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3я Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3я. Книга Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3я. Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-я Книга Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-я Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-я. Книга Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-я. Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3е Книга Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3е Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3е. Книга Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3е. Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-е Книга Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-е Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-е. Книга Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-е. Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Книга Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Книга Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1я Царей 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1я. Царей 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-я Царей 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-я. Царей 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1е Царей 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1е. Царей 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-е Царей 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-е. Царей 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Царей 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Царей 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Третья книга Царств 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III Царств 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (rus)", () => {
		const samples = [
			"3я Книга Царств 1:1",
			"3я Царств 1:1",
			"3я. Книга Царств 1:1",
			"3я. Царств 1:1",
			"3-я Книга Царств 1:1",
			"3-я Царств 1:1",
			"3-я. Книга Царств 1:1",
			"3-я. Царств 1:1",
			"3е Книга Царств 1:1",
			"3е Царств 1:1",
			"3е. Книга Царств 1:1",
			"3е. Царств 1:1",
			"3-е Книга Царств 1:1",
			"3-е Царств 1:1",
			"3-е. Книга Царств 1:1",
			"3-е. Царств 1:1",
			"3 Книга Царств 1:1",
			"3 Царств 1:1",
			"3. Книга Царств 1:1",
			"3. Царств 1:1",
			"1я Царей 1:1",
			"1я. Царей 1:1",
			"1-я Царей 1:1",
			"1-я. Царей 1:1",
			"1е Царей 1:1",
			"1е. Царей 1:1",
			"1-е Царей 1:1",
			"1-е. Царей 1:1",
			"1 Царей 1:1",
			"1. Царей 1:1",
			"3 Цар 1:1",
			"1Kgs 1:1",
			"Третья книга Царств 1:1",
			"III Царств 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (rus)", () => {
		assert.equal(p.parse("4я Книга Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4я Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4я. Книга Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4я. Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4-я Книга Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4-я Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4-я. Книга Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4-я. Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4е Книга Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4е Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4е. Книга Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4е. Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4-е Книга Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4-е Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4-е. Книга Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4-е. Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Книга Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Книга Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2я Царей 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2я. Царей 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-я Царей 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-я. Царей 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2е Царей 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2е. Царей 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-е Царей 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-е. Царей 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Царей 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Царей 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четвертая книга Царств 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV Царств 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (rus)", () => {
		const samples = [
			"4я Книга Царств 1:1",
			"4я Царств 1:1",
			"4я. Книга Царств 1:1",
			"4я. Царств 1:1",
			"4-я Книга Царств 1:1",
			"4-я Царств 1:1",
			"4-я. Книга Царств 1:1",
			"4-я. Царств 1:1",
			"4е Книга Царств 1:1",
			"4е Царств 1:1",
			"4е. Книга Царств 1:1",
			"4е. Царств 1:1",
			"4-е Книга Царств 1:1",
			"4-е Царств 1:1",
			"4-е. Книга Царств 1:1",
			"4-е. Царств 1:1",
			"4 Книга Царств 1:1",
			"4 Царств 1:1",
			"4. Книга Царств 1:1",
			"4. Царств 1:1",
			"2я Царей 1:1",
			"2я. Царей 1:1",
			"2-я Царей 1:1",
			"2-я. Царей 1:1",
			"2е Царей 1:1",
			"2е. Царей 1:1",
			"2-е Царей 1:1",
			"2-е. Царей 1:1",
			"2 Царей 1:1",
			"2. Царей 1:1",
			"4 Цар 1:1",
			"2Kgs 1:1",
			"Четвертая книга Царств 1:1",
			"IV Царств 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (rus)", () => {
		assert.equal(p.parse("1я Книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1я Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1я Летопись 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1я Хроник 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1я. Книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1я. Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1я. Летопись 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1я. Хроник 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-я Книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-я Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-я Летопись 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-я Хроник 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-я. Книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-я. Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-я. Летопись 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-я. Хроник 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1е Книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1е Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1е Летопись 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1е Хроник 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1е. Книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1е. Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1е. Летопись 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1е. Хроник 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е Книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е Летопись 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е Хроник 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е. Книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е. Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е. Летопись 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е. Хроник 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Летопись 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Хроник 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Летопись 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Хроник 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Лет 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Пар 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Первая книга Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Паралипоменон 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (rus)", () => {
		const samples = [
			"1я Книга Паралипоменон 1:1",
			"1я Паралипоменон 1:1",
			"1я Летопись 1:1",
			"1я Хроник 1:1",
			"1я. Книга Паралипоменон 1:1",
			"1я. Паралипоменон 1:1",
			"1я. Летопись 1:1",
			"1я. Хроник 1:1",
			"1-я Книга Паралипоменон 1:1",
			"1-я Паралипоменон 1:1",
			"1-я Летопись 1:1",
			"1-я Хроник 1:1",
			"1-я. Книга Паралипоменон 1:1",
			"1-я. Паралипоменон 1:1",
			"1-я. Летопись 1:1",
			"1-я. Хроник 1:1",
			"1е Книга Паралипоменон 1:1",
			"1е Паралипоменон 1:1",
			"1е Летопись 1:1",
			"1е Хроник 1:1",
			"1е. Книга Паралипоменон 1:1",
			"1е. Паралипоменон 1:1",
			"1е. Летопись 1:1",
			"1е. Хроник 1:1",
			"1-е Книга Паралипоменон 1:1",
			"1-е Паралипоменон 1:1",
			"1-е Летопись 1:1",
			"1-е Хроник 1:1",
			"1-е. Книга Паралипоменон 1:1",
			"1-е. Паралипоменон 1:1",
			"1-е. Летопись 1:1",
			"1-е. Хроник 1:1",
			"1 Книга Паралипоменон 1:1",
			"1 Паралипоменон 1:1",
			"1 Летопись 1:1",
			"1 Хроник 1:1",
			"1. Книга Паралипоменон 1:1",
			"1. Паралипоменон 1:1",
			"1. Летопись 1:1",
			"1. Хроник 1:1",
			"1 Лет 1:1",
			"1 Пар 1:1",
			"1Chr 1:1",
			"Первая книга Паралипоменон 1:1",
			"I Паралипоменон 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (rus)", () => {
		assert.equal(p.parse("2я Книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2я Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2я Летопись 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2я Хроник 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2я. Книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2я. Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2я. Летопись 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2я. Хроник 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-я Книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-я Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-я Летопись 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-я Хроник 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-я. Книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-я. Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-я. Летопись 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-я. Хроник 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2е Книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2е Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2е Летопись 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2е Хроник 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2е. Книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2е. Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2е. Летопись 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2е. Хроник 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е Книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е Летопись 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е Хроник 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е. Книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е. Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е. Летопись 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е. Хроник 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Летопись 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Хроник 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Летопись 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Хроник 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Лет 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Пар 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Вторая книга Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Паралипоменон 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (rus)", () => {
		const samples = [
			"2я Книга Паралипоменон 1:1",
			"2я Паралипоменон 1:1",
			"2я Летопись 1:1",
			"2я Хроник 1:1",
			"2я. Книга Паралипоменон 1:1",
			"2я. Паралипоменон 1:1",
			"2я. Летопись 1:1",
			"2я. Хроник 1:1",
			"2-я Книга Паралипоменон 1:1",
			"2-я Паралипоменон 1:1",
			"2-я Летопись 1:1",
			"2-я Хроник 1:1",
			"2-я. Книга Паралипоменон 1:1",
			"2-я. Паралипоменон 1:1",
			"2-я. Летопись 1:1",
			"2-я. Хроник 1:1",
			"2е Книга Паралипоменон 1:1",
			"2е Паралипоменон 1:1",
			"2е Летопись 1:1",
			"2е Хроник 1:1",
			"2е. Книга Паралипоменон 1:1",
			"2е. Паралипоменон 1:1",
			"2е. Летопись 1:1",
			"2е. Хроник 1:1",
			"2-е Книга Паралипоменон 1:1",
			"2-е Паралипоменон 1:1",
			"2-е Летопись 1:1",
			"2-е Хроник 1:1",
			"2-е. Книга Паралипоменон 1:1",
			"2-е. Паралипоменон 1:1",
			"2-е. Летопись 1:1",
			"2-е. Хроник 1:1",
			"2 Книга Паралипоменон 1:1",
			"2 Паралипоменон 1:1",
			"2 Летопись 1:1",
			"2 Хроник 1:1",
			"2. Книга Паралипоменон 1:1",
			"2. Паралипоменон 1:1",
			"2. Летопись 1:1",
			"2. Хроник 1:1",
			"2 Лет 1:1",
			"2 Пар 1:1",
			"2Chr 1:1",
			"Вторая книга Паралипоменон 1:1",
			"II Паралипоменон 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (rus)", () => {
		assert.equal(p.parse("Книга Неемии 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неемии 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неемия 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неем 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (rus)", () => {
		const samples = [
			"Книга Неемии 1:1",
			"Неемии 1:1",
			"Неемия 1:1",
			"Неем 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (rus)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (rus)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (rus)", () => {
		assert.equal(p.parse("Книга Есфири 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Есфирь 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Есф 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эсфирь 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (rus)", () => {
		const samples = [
			"Книга Есфири 1:1",
			"Есфирь 1:1",
			"Esth 1:1",
			"Есф 1:1",
			"Эсфирь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (rus)", () => {
		assert.equal(p.parse("Книга Иова 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Иова 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Аюб 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Иов 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (rus)", () => {
		const samples = [
			"Книга Иова 1:1",
			"Иова 1:1",
			"Job 1:1",
			"Аюб 1:1",
			"Иов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (rus)", () => {
		assert.equal(p.parse("Псалтырь 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалтирь 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалмы 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалом 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Забур 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псал 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Заб 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Пс 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (rus)", () => {
		const samples = [
			"Псалтырь 1:1",
			"Псалтирь 1:1",
			"Псалмы 1:1",
			"Псалом 1:1",
			"Забур 1:1",
			"Псал 1:1",
			"Заб 1:1",
			"Ps 1:1",
			"Пс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (rus)", () => {
		assert.equal(p.parse("Молитва Азария 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (rus)", () => {
		const samples = [
			"Молитва Азария 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (rus)", () => {
		assert.equal(p.parse("Книга притчей Соломоновых 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Мудрые изречения 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Притчи 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Мудр 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Прит 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Пр 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Притчи Соломона 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (rus)", () => {
		const samples = [
			"Книга притчей Соломоновых 1:1",
			"Мудрые изречения 1:1",
			"Притчи 1:1",
			"Prov 1:1",
			"Мудр 1:1",
			"Прит 1:1",
			"Пр 1:1",
			"Притчи Соломона 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (rus)", () => {
		assert.equal(p.parse("Книга Екклесиаста 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Размышления 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Екклесиаст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Разм 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Екк 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Книга Екклезиаста, или Проповедника 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Экклезиаст 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (rus)", () => {
		const samples = [
			"Книга Екклесиаста 1:1",
			"Размышления 1:1",
			"Екклесиаст 1:1",
			"Eccl 1:1",
			"Разм 1:1",
			"Екк 1:1",
			"Книга Екклезиаста, или Проповедника 1:1",
			"Экклезиаст 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (rus)", () => {
		assert.equal(p.parse("Благодарственная песнь отроков 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Молитва святых трех отроков 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Песнь трёх отроков 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (rus)", () => {
		const samples = [
			"Благодарственная песнь отроков 1:1",
			"Молитва святых трех отроков 1:1",
			"Песнь трёх отроков 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (rus)", () => {
		assert.equal(p.parse("Песнь песней Соломона 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Песнь песней 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Песнь Сулаймона 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Песнь Сулеймана 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Песни Песней 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Песнь 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Песн 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Песнь Соломона 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (rus)", () => {
		const samples = [
			"Песнь песней Соломона 1:1",
			"Песнь песней 1:1",
			"Песнь Сулаймона 1:1",
			"Песнь Сулеймана 1:1",
			"Песни Песней 1:1",
			"Песнь 1:1",
			"Song 1:1",
			"Песн 1:1",
			"Песнь Соломона 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (rus)", () => {
		assert.equal(p.parse("Книга пророка Иеремии 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Иеремии 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Иеремия 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Иер 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (rus)", () => {
		const samples = [
			"Книга пророка Иеремии 1:1",
			"Иеремии 1:1",
			"Иеремия 1:1",
			"Jer 1:1",
			"Иер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (rus)", () => {
		assert.equal(p.parse("Книга пророка Иезекииля 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Иезекииль 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Иезекииля 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езекиил 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езек 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Иез 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (rus)", () => {
		const samples = [
			"Книга пророка Иезекииля 1:1",
			"Иезекииль 1:1",
			"Иезекииля 1:1",
			"Езекиил 1:1",
			"Ezek 1:1",
			"Езек 1:1",
			"Иез 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (rus)", () => {
		assert.equal(p.parse("Книга пророка Даниила 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Даниила 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Даниил 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Даниял 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дониёл 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дон 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (rus)", () => {
		const samples = [
			"Книга пророка Даниила 1:1",
			"Даниила 1:1",
			"Даниил 1:1",
			"Даниял 1:1",
			"Дониёл 1:1",
			"Dan 1:1",
			"Дан 1:1",
			"Дон 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (rus)", () => {
		assert.equal(p.parse("Книга пророка Осии 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Осии 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Осия 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ос 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (rus)", () => {
		const samples = [
			"Книга пророка Осии 1:1",
			"Осии 1:1",
			"Осия 1:1",
			"Hos 1:1",
			"Ос 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (rus)", () => {
		assert.equal(p.parse("Книга пророка Иоиля 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Иоиль 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Иоиля 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Иоил 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (rus)", () => {
		const samples = [
			"Книга пророка Иоиля 1:1",
			"Иоиль 1:1",
			"Иоиля 1:1",
			"Joel 1:1",
			"Иоил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (rus)", () => {
		assert.equal(p.parse("Книга пророка Амоса 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амоса 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ам 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (rus)", () => {
		const samples = [
			"Книга пророка Амоса 1:1",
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
describe("Localized book Obad (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (rus)", () => {
		assert.equal(p.parse("Книга пророка Авдия 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авдий 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авдия 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авд 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (rus)", () => {
		const samples = [
			"Книга пророка Авдия 1:1",
			"Авдий 1:1",
			"Авдия 1:1",
			"Obad 1:1",
			"Авд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (rus)", () => {
		assert.equal(p.parse("Книга пророка Ионы 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Иона 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ионы 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Юнус 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (rus)", () => {
		const samples = [
			"Книга пророка Ионы 1:1",
			"Jonah 1:1",
			"Иона 1:1",
			"Ионы 1:1",
			"Юнус 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (rus)", () => {
		assert.equal(p.parse("Книга пророка Михея 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Михей 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Михея 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мих 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (rus)", () => {
		const samples = [
			"Книга пророка Михея 1:1",
			"Михей 1:1",
			"Михея 1:1",
			"Mic 1:1",
			"Мих 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (rus)", () => {
		assert.equal(p.parse("Книга пророка Наума 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Наума 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Наум 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (rus)", () => {
		const samples = [
			"Книга пророка Наума 1:1",
			"Наума 1:1",
			"Наум 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (rus)", () => {
		assert.equal(p.parse("Книга пророка Аввакума 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Аввакума 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Аввакум 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авв 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (rus)", () => {
		const samples = [
			"Книга пророка Аввакума 1:1",
			"Аввакума 1:1",
			"Аввакум 1:1",
			"Hab 1:1",
			"Авв 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (rus)", () => {
		assert.equal(p.parse("Книга пророка Софонии 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Софонии 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Софония 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Соф 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (rus)", () => {
		const samples = [
			"Книга пророка Софонии 1:1",
			"Софонии 1:1",
			"Софония 1:1",
			"Zeph 1:1",
			"Соф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (rus)", () => {
		assert.equal(p.parse("Книга пророка Аггея 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Аггей 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Аггея 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Агг 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (rus)", () => {
		const samples = [
			"Книга пророка Аггея 1:1",
			"Аггей 1:1",
			"Аггея 1:1",
			"Hag 1:1",
			"Агг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (rus)", () => {
		assert.equal(p.parse("Книга пророка Захарии 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Закария 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Захарии 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Захария 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зак 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зах 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (rus)", () => {
		const samples = [
			"Книга пророка Захарии 1:1",
			"Закария 1:1",
			"Захарии 1:1",
			"Захария 1:1",
			"Zech 1:1",
			"Зак 1:1",
			"Зах 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (rus)", () => {
		assert.equal(p.parse("Книга пророка Малахии 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малахии 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малахия 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (rus)", () => {
		const samples = [
			"Книга пророка Малахии 1:1",
			"Малахии 1:1",
			"Малахия 1:1",
			"Mal 1:1",
			"Мал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (rus)", () => {
		assert.equal(p.parse("Евангелие от Матфея 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("От Матфея 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матфея 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матай 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матто 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мат 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мт 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мф 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("От Матфея святое благовествование 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матфей 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (rus)", () => {
		const samples = [
			"Евангелие от Матфея 1:1",
			"От Матфея 1:1",
			"Матфея 1:1",
			"Матай 1:1",
			"Матто 1:1",
			"Matt 1:1",
			"Мат 1:1",
			"Мт 1:1",
			"Мф 1:1",
			"От Матфея святое благовествование 1:1",
			"Матфей 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (rus)", () => {
		assert.equal(p.parse("Евангелие от Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("От Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мр 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("От Марка святое благовествование 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (rus)", () => {
		const samples = [
			"Евангелие от Марка 1:1",
			"От Марка 1:1",
			"Марка 1:1",
			"Mark 1:1",
			"Марк 1:1",
			"Мк 1:1",
			"Мр 1:1",
			"От Марка святое благовествование 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (rus)", () => {
		assert.equal(p.parse("Евангелие от Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("От Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Луко 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("От Луки святое благовествование 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (rus)", () => {
		const samples = [
			"Евангелие от Луки 1:1",
			"От Луки 1:1",
			"Luke 1:1",
			"Лука 1:1",
			"Луки 1:1",
			"Луко 1:1",
			"Лк 1:1",
			"От Луки святое благовествование 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (rus)", () => {
		assert.equal(p.parse("1я послание Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1я Иохана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1я. послание Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1я. Иохана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-я послание Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-я Иохана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-я. послание Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-я. Иохана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1е послание Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1е Иохана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1е. послание Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1е. Иохана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е послание Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е Иохана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е. послание Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е. Иохана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 послание Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Иохана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. послание Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Иохана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ин 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1я Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1я. Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-я Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-я. Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1е Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1е. Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е. Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Первое послание апостола Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е посл. Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Первое послание Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Послание Иоанна 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (rus)", () => {
		const samples = [
			"1я послание Иоанна 1:1",
			"1я Иохана 1:1",
			"1я. послание Иоанна 1:1",
			"1я. Иохана 1:1",
			"1-я послание Иоанна 1:1",
			"1-я Иохана 1:1",
			"1-я. послание Иоанна 1:1",
			"1-я. Иохана 1:1",
			"1е послание Иоанна 1:1",
			"1е Иохана 1:1",
			"1е. послание Иоанна 1:1",
			"1е. Иохана 1:1",
			"1-е послание Иоанна 1:1",
			"1-е Иохана 1:1",
			"1-е. послание Иоанна 1:1",
			"1-е. Иохана 1:1",
			"1 послание Иоанна 1:1",
			"1 Иохана 1:1",
			"1. послание Иоанна 1:1",
			"1. Иохана 1:1",
			"1 Иоанна 1:1",
			"1John 1:1",
			"1 Ин 1:1",
			"1я Иоанна 1:1",
			"1я. Иоанна 1:1",
			"1-я Иоанна 1:1",
			"1-я. Иоанна 1:1",
			"1е Иоанна 1:1",
			"1е. Иоанна 1:1",
			"1-е Иоанна 1:1",
			"1-е. Иоанна 1:1",
			"1. Иоанна 1:1",
			"Первое послание апостола Иоанна 1:1",
			"1-е посл. Иоанна 1:1",
			"Первое послание Иоанна 1:1",
			"I Послание Иоанна 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (rus)", () => {
		assert.equal(p.parse("2я послание Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2я Иохана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2я. послание Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2я. Иохана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-я послание Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-я Иохана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-я. послание Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-я. Иохана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2е послание Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2е Иохана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2е. послание Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2е. Иохана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е послание Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е Иохана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е. послание Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е. Иохана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 послание Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Иохана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. послание Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Иохана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ин 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2я Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2я. Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-я Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-я. Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2е Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2е. Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е. Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второе послание апостола Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е посл. Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Второе послание Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Послание Иоанна 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (rus)", () => {
		const samples = [
			"2я послание Иоанна 1:1",
			"2я Иохана 1:1",
			"2я. послание Иоанна 1:1",
			"2я. Иохана 1:1",
			"2-я послание Иоанна 1:1",
			"2-я Иохана 1:1",
			"2-я. послание Иоанна 1:1",
			"2-я. Иохана 1:1",
			"2е послание Иоанна 1:1",
			"2е Иохана 1:1",
			"2е. послание Иоанна 1:1",
			"2е. Иохана 1:1",
			"2-е послание Иоанна 1:1",
			"2-е Иохана 1:1",
			"2-е. послание Иоанна 1:1",
			"2-е. Иохана 1:1",
			"2 послание Иоанна 1:1",
			"2 Иохана 1:1",
			"2. послание Иоанна 1:1",
			"2. Иохана 1:1",
			"2 Иоанна 1:1",
			"2John 1:1",
			"2 Ин 1:1",
			"2я Иоанна 1:1",
			"2я. Иоанна 1:1",
			"2-я Иоанна 1:1",
			"2-я. Иоанна 1:1",
			"2е Иоанна 1:1",
			"2е. Иоанна 1:1",
			"2-е Иоанна 1:1",
			"2-е. Иоанна 1:1",
			"2. Иоанна 1:1",
			"Второе послание апостола Иоанна 1:1",
			"2-е посл. Иоанна 1:1",
			"Второе послание Иоанна 1:1",
			"II Послание Иоанна 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (rus)", () => {
		assert.equal(p.parse("3я послание Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3я Иохана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3я. послание Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3я. Иохана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-я послание Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-я Иохана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-я. послание Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-я. Иохана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3е послание Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3е Иохана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3е. послание Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3е. Иохана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е послание Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е Иохана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е. послание Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е. Иохана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 послание Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Иохана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. послание Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Иохана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ин 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3я Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3я. Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-я Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-я. Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3е Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3е. Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е. Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третье послание апостола Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е посл. Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третье послание Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Послание Иоанна 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (rus)", () => {
		const samples = [
			"3я послание Иоанна 1:1",
			"3я Иохана 1:1",
			"3я. послание Иоанна 1:1",
			"3я. Иохана 1:1",
			"3-я послание Иоанна 1:1",
			"3-я Иохана 1:1",
			"3-я. послание Иоанна 1:1",
			"3-я. Иохана 1:1",
			"3е послание Иоанна 1:1",
			"3е Иохана 1:1",
			"3е. послание Иоанна 1:1",
			"3е. Иохана 1:1",
			"3-е послание Иоанна 1:1",
			"3-е Иохана 1:1",
			"3-е. послание Иоанна 1:1",
			"3-е. Иохана 1:1",
			"3 послание Иоанна 1:1",
			"3 Иохана 1:1",
			"3. послание Иоанна 1:1",
			"3. Иохана 1:1",
			"3 Иоанна 1:1",
			"3John 1:1",
			"3 Ин 1:1",
			"3я Иоанна 1:1",
			"3я. Иоанна 1:1",
			"3-я Иоанна 1:1",
			"3-я. Иоанна 1:1",
			"3е Иоанна 1:1",
			"3е. Иоанна 1:1",
			"3-е Иоанна 1:1",
			"3-е. Иоанна 1:1",
			"3. Иоанна 1:1",
			"Третье послание апостола Иоанна 1:1",
			"3-е посл. Иоанна 1:1",
			"Третье послание Иоанна 1:1",
			"III Послание Иоанна 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (rus)", () => {
		assert.equal(p.parse("Деяния 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Деян 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Деяния Апостолов 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Деяния святых апостолов 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (rus)", () => {
		const samples = [
			"Деяния 1:1",
			"Acts 1:1",
			"Деян 1:1",
			"Деяния Апостолов 1:1",
			"Деяния святых апостолов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (rus)", () => {
		assert.equal(p.parse("Послание к Римлянам 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("К Римлянам 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Римлянам 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Послание римлянам 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Послание Рим 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Христианам в Риме 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (rus)", () => {
		const samples = [
			"Послание к Римлянам 1:1",
			"К Римлянам 1:1",
			"Римлянам 1:1",
			"Rom 1:1",
			"Рим 1:1",
			"Послание римлянам 1:1",
			"Послание Рим 1:1",
			"Христианам в Риме 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (rus)", () => {
		assert.equal(p.parse("1я к Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1я Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1я. к Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1я. Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-я к Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-я Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-я. к Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-я. Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1е к Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1е Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1е. к Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1е. Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е к Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е. к Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е. Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 к Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. к Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Первое послание к Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е посл. коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Послание в Коринф 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Христианам в Коринфе 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (rus)", () => {
		const samples = [
			"1я к Коринфянам 1:1",
			"1я Коринфянам 1:1",
			"1я. к Коринфянам 1:1",
			"1я. Коринфянам 1:1",
			"1-я к Коринфянам 1:1",
			"1-я Коринфянам 1:1",
			"1-я. к Коринфянам 1:1",
			"1-я. Коринфянам 1:1",
			"1е к Коринфянам 1:1",
			"1е Коринфянам 1:1",
			"1е. к Коринфянам 1:1",
			"1е. Коринфянам 1:1",
			"1-е к Коринфянам 1:1",
			"1-е Коринфянам 1:1",
			"1-е. к Коринфянам 1:1",
			"1-е. Коринфянам 1:1",
			"1 к Коринфянам 1:1",
			"1 Коринфянам 1:1",
			"1. к Коринфянам 1:1",
			"1. Коринфянам 1:1",
			"1 Кор 1:1",
			"1Cor 1:1",
			"Первое послание к Коринфянам 1:1",
			"1-е посл. коринфянам 1:1",
			"I Послание в Коринф 1:1",
			"1 Христианам в Коринфе 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (rus)", () => {
		assert.equal(p.parse("2я к Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2я Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2я. к Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2я. Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-я к Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-я Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-я. к Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-я. Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2е к Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2е Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2е. к Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2е. Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е к Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е. к Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е. Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 к Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. к Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Второе послание к Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е посл. коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Послание в Коринф 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Христианам в Коринфе 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (rus)", () => {
		const samples = [
			"2я к Коринфянам 1:1",
			"2я Коринфянам 1:1",
			"2я. к Коринфянам 1:1",
			"2я. Коринфянам 1:1",
			"2-я к Коринфянам 1:1",
			"2-я Коринфянам 1:1",
			"2-я. к Коринфянам 1:1",
			"2-я. Коринфянам 1:1",
			"2е к Коринфянам 1:1",
			"2е Коринфянам 1:1",
			"2е. к Коринфянам 1:1",
			"2е. Коринфянам 1:1",
			"2-е к Коринфянам 1:1",
			"2-е Коринфянам 1:1",
			"2-е. к Коринфянам 1:1",
			"2-е. Коринфянам 1:1",
			"2 к Коринфянам 1:1",
			"2 Коринфянам 1:1",
			"2. к Коринфянам 1:1",
			"2. Коринфянам 1:1",
			"2 Кор 1:1",
			"2Cor 1:1",
			"Второе послание к Коринфянам 1:1",
			"2-е посл. коринфянам 1:1",
			"II Послание в Коринф 1:1",
			"2 Христианам в Коринфе 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (rus)", () => {
		assert.equal(p.parse("Послание к Галатам 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("К Галатам 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галатам 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Послание галатам 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Послание в Галатию 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Христианам в Галатии 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (rus)", () => {
		const samples = [
			"Послание к Галатам 1:1",
			"К Галатам 1:1",
			"Галатам 1:1",
			"Gal 1:1",
			"Гал 1:1",
			"Послание галатам 1:1",
			"Послание в Галатию 1:1",
			"Христианам в Галатии 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (rus)", () => {
		assert.equal(p.parse("Послание к Ефесянам 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("К Ефесянам 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ефесянам 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфесянам 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Еф 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Послание эфесянам 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Послание в Эфес 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Христианам в Эфесе 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (rus)", () => {
		const samples = [
			"Послание к Ефесянам 1:1",
			"К Ефесянам 1:1",
			"Ефесянам 1:1",
			"Эфесянам 1:1",
			"Eph 1:1",
			"Еф 1:1",
			"Эф 1:1",
			"Послание эфесянам 1:1",
			"Послание в Эфес 1:1",
			"Христианам в Эфесе 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (rus)", () => {
		assert.equal(p.parse("Послание к Филиппийцам 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("К Филиппийцам 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филиппийцам 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Фил 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Послание филиппийцам 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Послание в Филиппы 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Христианам в Филиппах 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (rus)", () => {
		const samples = [
			"Послание к Филиппийцам 1:1",
			"К Филиппийцам 1:1",
			"Филиппийцам 1:1",
			"Phil 1:1",
			"Фил 1:1",
			"Флп 1:1",
			"Послание филиппийцам 1:1",
			"Послание в Филиппы 1:1",
			"Христианам в Филиппах 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (rus)", () => {
		assert.equal(p.parse("Послание к Колоссянам 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("К Колоссянам 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колоссянам 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Послание колоссянам 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Послание в Колоссы 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Христианам в Колоссах 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (rus)", () => {
		const samples = [
			"Послание к Колоссянам 1:1",
			"К Колоссянам 1:1",
			"Колоссянам 1:1",
			"Col 1:1",
			"Кол 1:1",
			"Послание колоссянам 1:1",
			"Послание в Колоссы 1:1",
			"Христианам в Колоссах 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (rus)", () => {
		assert.equal(p.parse("1я к Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1я Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1я. к Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1я. Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-я к Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-я Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-я. к Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-я. Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1е к Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1е Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1е. к Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1е. Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е к Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е. к Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е. Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 к Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. к Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Фес 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Первое послание Солунянам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е посл. фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Первое послание к Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Послание в Фессалонику 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Первое послание к Фессалоникийцам (Солунянам) 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Христианам в Фессалониках 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (rus)", () => {
		const samples = [
			"1я к Фессалоникийцам 1:1",
			"1я Фессалоникийцам 1:1",
			"1я. к Фессалоникийцам 1:1",
			"1я. Фессалоникийцам 1:1",
			"1-я к Фессалоникийцам 1:1",
			"1-я Фессалоникийцам 1:1",
			"1-я. к Фессалоникийцам 1:1",
			"1-я. Фессалоникийцам 1:1",
			"1е к Фессалоникийцам 1:1",
			"1е Фессалоникийцам 1:1",
			"1е. к Фессалоникийцам 1:1",
			"1е. Фессалоникийцам 1:1",
			"1-е к Фессалоникийцам 1:1",
			"1-е Фессалоникийцам 1:1",
			"1-е. к Фессалоникийцам 1:1",
			"1-е. Фессалоникийцам 1:1",
			"1 к Фессалоникийцам 1:1",
			"1 Фессалоникийцам 1:1",
			"1. к Фессалоникийцам 1:1",
			"1. Фессалоникийцам 1:1",
			"1Thess 1:1",
			"1 Фес 1:1",
			"Первое послание Солунянам 1:1",
			"1-е посл. фессалоникийцам 1:1",
			"Первое послание к Фессалоникийцам 1:1",
			"I Послание в Фессалонику 1:1",
			"Первое послание к Фессалоникийцам (Солунянам) 1:1",
			"1 Христианам в Фессалониках 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (rus)", () => {
		assert.equal(p.parse("2я к Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2я Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2я. к Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2я. Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-я к Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-я Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-я. к Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-я. Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2е к Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2е Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2е. к Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2е. Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е к Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е. к Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е. Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 к Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. к Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Фес 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второе послание Солунянам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е посл. фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второе послание к Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Послание в Фессалонику 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Второе послание к Фессалоникийцам (Солунянам) 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Христианам в Фессалониках 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (rus)", () => {
		const samples = [
			"2я к Фессалоникийцам 1:1",
			"2я Фессалоникийцам 1:1",
			"2я. к Фессалоникийцам 1:1",
			"2я. Фессалоникийцам 1:1",
			"2-я к Фессалоникийцам 1:1",
			"2-я Фессалоникийцам 1:1",
			"2-я. к Фессалоникийцам 1:1",
			"2-я. Фессалоникийцам 1:1",
			"2е к Фессалоникийцам 1:1",
			"2е Фессалоникийцам 1:1",
			"2е. к Фессалоникийцам 1:1",
			"2е. Фессалоникийцам 1:1",
			"2-е к Фессалоникийцам 1:1",
			"2-е Фессалоникийцам 1:1",
			"2-е. к Фессалоникийцам 1:1",
			"2-е. Фессалоникийцам 1:1",
			"2 к Фессалоникийцам 1:1",
			"2 Фессалоникийцам 1:1",
			"2. к Фессалоникийцам 1:1",
			"2. Фессалоникийцам 1:1",
			"2Thess 1:1",
			"2 Фес 1:1",
			"Второе послание Солунянам 1:1",
			"2-е посл. фессалоникийцам 1:1",
			"Второе послание к Фессалоникийцам 1:1",
			"II Послание в Фессалонику 1:1",
			"Второе послание к Фессалоникийцам (Солунянам) 1:1",
			"2 Христианам в Фессалониках 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (rus)", () => {
		assert.equal(p.parse("1я к Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1я Тиметею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1я Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1я. к Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1я. Тиметею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1я. Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-я к Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-я Тиметею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-я Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-я. к Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-я. Тиметею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-я. Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1е к Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1е Тиметею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1е Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1е. к Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1е. Тиметею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1е. Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е к Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е Тиметею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е. к Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е. Тиметею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е. Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 к Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тиметею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. к Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тиметею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Первое послание к Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е посл. Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Послание Тимофею 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (rus)", () => {
		const samples = [
			"1я к Тимофею 1:1",
			"1я Тиметею 1:1",
			"1я Тимофею 1:1",
			"1я. к Тимофею 1:1",
			"1я. Тиметею 1:1",
			"1я. Тимофею 1:1",
			"1-я к Тимофею 1:1",
			"1-я Тиметею 1:1",
			"1-я Тимофею 1:1",
			"1-я. к Тимофею 1:1",
			"1-я. Тиметею 1:1",
			"1-я. Тимофею 1:1",
			"1е к Тимофею 1:1",
			"1е Тиметею 1:1",
			"1е Тимофею 1:1",
			"1е. к Тимофею 1:1",
			"1е. Тиметею 1:1",
			"1е. Тимофею 1:1",
			"1-е к Тимофею 1:1",
			"1-е Тиметею 1:1",
			"1-е Тимофею 1:1",
			"1-е. к Тимофею 1:1",
			"1-е. Тиметею 1:1",
			"1-е. Тимофею 1:1",
			"1 к Тимофею 1:1",
			"1 Тиметею 1:1",
			"1 Тимофею 1:1",
			"1. к Тимофею 1:1",
			"1. Тиметею 1:1",
			"1. Тимофею 1:1",
			"1 Тим 1:1",
			"1Tim 1:1",
			"Первое послание к Тимофею 1:1",
			"1-е посл. Тимофею 1:1",
			"I Послание Тимофею 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (rus)", () => {
		assert.equal(p.parse("2я к Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2я Тиметею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2я Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2я. к Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2я. Тиметею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2я. Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-я к Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-я Тиметею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-я Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-я. к Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-я. Тиметею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-я. Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2е к Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2е Тиметею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2е Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2е. к Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2е. Тиметею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2е. Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е к Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е Тиметею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е. к Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е. Тиметею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е. Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 к Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тиметею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. к Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тиметею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Второе послание к Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е посл. Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Послание Тимофею 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (rus)", () => {
		const samples = [
			"2я к Тимофею 1:1",
			"2я Тиметею 1:1",
			"2я Тимофею 1:1",
			"2я. к Тимофею 1:1",
			"2я. Тиметею 1:1",
			"2я. Тимофею 1:1",
			"2-я к Тимофею 1:1",
			"2-я Тиметею 1:1",
			"2-я Тимофею 1:1",
			"2-я. к Тимофею 1:1",
			"2-я. Тиметею 1:1",
			"2-я. Тимофею 1:1",
			"2е к Тимофею 1:1",
			"2е Тиметею 1:1",
			"2е Тимофею 1:1",
			"2е. к Тимофею 1:1",
			"2е. Тиметею 1:1",
			"2е. Тимофею 1:1",
			"2-е к Тимофею 1:1",
			"2-е Тиметею 1:1",
			"2-е Тимофею 1:1",
			"2-е. к Тимофею 1:1",
			"2-е. Тиметею 1:1",
			"2-е. Тимофею 1:1",
			"2 к Тимофею 1:1",
			"2 Тиметею 1:1",
			"2 Тимофею 1:1",
			"2. к Тимофею 1:1",
			"2. Тиметею 1:1",
			"2. Тимофею 1:1",
			"2 Тим 1:1",
			"2Tim 1:1",
			"Второе послание к Тимофею 1:1",
			"2-е посл. Тимофею 1:1",
			"II Послание Тимофею 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (rus)", () => {
		assert.equal(p.parse("Послание к Титу 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("К Титу 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Титу 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Послание Титу 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (rus)", () => {
		const samples = [
			"Послание к Титу 1:1",
			"К Титу 1:1",
			"Titus 1:1",
			"Титу 1:1",
			"Тит 1:1",
			"Послание Титу 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (rus)", () => {
		assert.equal(p.parse("Послание к Филимону 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("К Филимону 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филимону 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Послание Филимону 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (rus)", () => {
		const samples = [
			"Послание к Филимону 1:1",
			"К Филимону 1:1",
			"Филимону 1:1",
			"Phlm 1:1",
			"Флм 1:1",
			"Послание Филимону 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (rus)", () => {
		assert.equal(p.parse("Послание к Евреям 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("К Евреям 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евреям 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Послание евреям 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (rus)", () => {
		const samples = [
			"Послание к Евреям 1:1",
			"К Евреям 1:1",
			"Евреям 1:1",
			"Heb 1:1",
			"Евр 1:1",
			"Послание евреям 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (rus)", () => {
		assert.equal(p.parse("Послание Иакова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Иакова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Якуб 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Иак 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Послание апостола Иакова 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (rus)", () => {
		const samples = [
			"Послание Иакова 1:1",
			"Иакова 1:1",
			"Якуб 1:1",
			"Jas 1:1",
			"Иак 1:1",
			"Послание апостола Иакова 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (rus)", () => {
		assert.equal(p.parse("1я послание Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1я Петруса 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1я Петира 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1я Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1я. послание Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1я. Петруса 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1я. Петира 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1я. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-я послание Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-я Петруса 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-я Петира 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-я Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-я. послание Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-я. Петруса 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-я. Петира 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-я. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1е послание Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1е Петруса 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1е Петира 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1е Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1е. послание Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1е. Петруса 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1е. Петира 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1е. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е послание Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е Петруса 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е Петира 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е. послание Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е. Петруса 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е. Петира 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 послание Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петруса 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петира 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. послание Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петруса 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петира 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Первое послание апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е посл. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Первое послание Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Послание Петра 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (rus)", () => {
		const samples = [
			"1я послание Петра 1:1",
			"1я Петруса 1:1",
			"1я Петира 1:1",
			"1я Петра 1:1",
			"1я. послание Петра 1:1",
			"1я. Петруса 1:1",
			"1я. Петира 1:1",
			"1я. Петра 1:1",
			"1-я послание Петра 1:1",
			"1-я Петруса 1:1",
			"1-я Петира 1:1",
			"1-я Петра 1:1",
			"1-я. послание Петра 1:1",
			"1-я. Петруса 1:1",
			"1-я. Петира 1:1",
			"1-я. Петра 1:1",
			"1е послание Петра 1:1",
			"1е Петруса 1:1",
			"1е Петира 1:1",
			"1е Петра 1:1",
			"1е. послание Петра 1:1",
			"1е. Петруса 1:1",
			"1е. Петира 1:1",
			"1е. Петра 1:1",
			"1-е послание Петра 1:1",
			"1-е Петруса 1:1",
			"1-е Петира 1:1",
			"1-е Петра 1:1",
			"1-е. послание Петра 1:1",
			"1-е. Петруса 1:1",
			"1-е. Петира 1:1",
			"1-е. Петра 1:1",
			"1 послание Петра 1:1",
			"1 Петруса 1:1",
			"1 Петира 1:1",
			"1 Петра 1:1",
			"1. послание Петра 1:1",
			"1. Петруса 1:1",
			"1. Петира 1:1",
			"1. Петра 1:1",
			"1 Пет 1:1",
			"1Pet 1:1",
			"Первое послание апостола Петра 1:1",
			"1-е посл. Петра 1:1",
			"Первое послание Петра 1:1",
			"I Послание Петра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (rus)", () => {
		assert.equal(p.parse("2я послание Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2я Петруса 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2я Петира 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2я Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2я. послание Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2я. Петруса 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2я. Петира 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2я. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-я послание Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-я Петруса 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-я Петира 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-я Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-я. послание Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-я. Петруса 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-я. Петира 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-я. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2е послание Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2е Петруса 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2е Петира 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2е Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2е. послание Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2е. Петруса 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2е. Петира 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2е. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е послание Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е Петруса 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е Петира 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е. послание Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е. Петруса 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е. Петира 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 послание Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петруса 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петира 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. послание Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петруса 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петира 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второе послание апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е посл. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Второе послание Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Послание Петра 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (rus)", () => {
		const samples = [
			"2я послание Петра 1:1",
			"2я Петруса 1:1",
			"2я Петира 1:1",
			"2я Петра 1:1",
			"2я. послание Петра 1:1",
			"2я. Петруса 1:1",
			"2я. Петира 1:1",
			"2я. Петра 1:1",
			"2-я послание Петра 1:1",
			"2-я Петруса 1:1",
			"2-я Петира 1:1",
			"2-я Петра 1:1",
			"2-я. послание Петра 1:1",
			"2-я. Петруса 1:1",
			"2-я. Петира 1:1",
			"2-я. Петра 1:1",
			"2е послание Петра 1:1",
			"2е Петруса 1:1",
			"2е Петира 1:1",
			"2е Петра 1:1",
			"2е. послание Петра 1:1",
			"2е. Петруса 1:1",
			"2е. Петира 1:1",
			"2е. Петра 1:1",
			"2-е послание Петра 1:1",
			"2-е Петруса 1:1",
			"2-е Петира 1:1",
			"2-е Петра 1:1",
			"2-е. послание Петра 1:1",
			"2-е. Петруса 1:1",
			"2-е. Петира 1:1",
			"2-е. Петра 1:1",
			"2 послание Петра 1:1",
			"2 Петруса 1:1",
			"2 Петира 1:1",
			"2 Петра 1:1",
			"2. послание Петра 1:1",
			"2. Петруса 1:1",
			"2. Петира 1:1",
			"2. Петра 1:1",
			"2 Пет 1:1",
			"2Pet 1:1",
			"Второе послание апостола Петра 1:1",
			"2-е посл. Петра 1:1",
			"Второе послание Петра 1:1",
			"II Послание Петра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (rus)", () => {
		assert.equal(p.parse("Послание Иуды 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуды 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуд 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Послание апостола Иуды 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (rus)", () => {
		const samples = [
			"Послание Иуды 1:1",
			"Jude 1:1",
			"Иуда 1:1",
			"Иуды 1:1",
			"Иуд 1:1",
			"Послание апостола Иуды 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (rus)", () => {
		assert.equal(p.parse("Товита 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Тов 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Книга Товита 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (rus)", () => {
		const samples = [
			"Товита 1:1",
			"Tob 1:1",
			"Тов 1:1",
			"Книга Товита 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (rus)", () => {
		assert.equal(p.parse("Юдифь 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Юди 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Книга Иудифи 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (rus)", () => {
		const samples = [
			"Юдифь 1:1",
			"Jdt 1:1",
			"Юди 1:1",
			"Книга Иудифи 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (rus)", () => {
		assert.equal(p.parse("Книга пророка Вару́ха 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Книга Варуха 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Бару́ха 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Варуха 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Вар 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (rus)", () => {
		const samples = [
			"Книга пророка Вару́ха 1:1",
			"Книга Варуха 1:1",
			"Бару́ха 1:1",
			"Варуха 1:1",
			"Bar 1:1",
			"Вар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (rus)", () => {
		assert.equal(p.parse("Сказанию о Сусанне и Данииле 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Сусанна и старцы 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Сусанна 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (rus)", () => {
		const samples = [
			"Сказанию о Сусанне и Данииле 1:1",
			"Сусанна и старцы 1:1",
			"Сусанна 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (rus)", () => {
		assert.equal(p.parse("1я Маккавеев 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1я. Маккавеев 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-я Маккавеев 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-я. Маккавеев 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1е Маккавеев 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1е. Маккавеев 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-е Маккавеев 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-е. Маккавеев 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Маккавеев 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Маккавеев 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Первая книга Маккавейская 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Макк 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (rus)", () => {
		const samples = [
			"1я Маккавеев 1:1",
			"1я. Маккавеев 1:1",
			"1-я Маккавеев 1:1",
			"1-я. Маккавеев 1:1",
			"1е Маккавеев 1:1",
			"1е. Маккавеев 1:1",
			"1-е Маккавеев 1:1",
			"1-е. Маккавеев 1:1",
			"1 Маккавеев 1:1",
			"1. Маккавеев 1:1",
			"Первая книга Маккавейская 1:1",
			"1 Макк 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (rus)", () => {
		assert.equal(p.parse("2я Маккавеев 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2я. Маккавеев 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-я Маккавеев 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-я. Маккавеев 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2е Маккавеев 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2е. Маккавеев 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-е Маккавеев 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-е. Маккавеев 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Маккавеев 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Маккавеев 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Вторая книга Маккавейская 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Макк 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (rus)", () => {
		const samples = [
			"2я Маккавеев 1:1",
			"2я. Маккавеев 1:1",
			"2-я Маккавеев 1:1",
			"2-я. Маккавеев 1:1",
			"2е Маккавеев 1:1",
			"2е. Маккавеев 1:1",
			"2-е Маккавеев 1:1",
			"2-е. Маккавеев 1:1",
			"2 Маккавеев 1:1",
			"2. Маккавеев 1:1",
			"Вторая книга Маккавейская 1:1",
			"2 Макк 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (rus)", () => {
		assert.equal(p.parse("3я Маккавеев 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3я. Маккавеев 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-я Маккавеев 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-я. Маккавеев 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3е Маккавеев 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3е. Маккавеев 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-е Маккавеев 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-е. Маккавеев 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Маккавеев 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Маккавеев 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Третья книга Маккавейская 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Макк 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (rus)", () => {
		const samples = [
			"3я Маккавеев 1:1",
			"3я. Маккавеев 1:1",
			"3-я Маккавеев 1:1",
			"3-я. Маккавеев 1:1",
			"3е Маккавеев 1:1",
			"3е. Маккавеев 1:1",
			"3-е Маккавеев 1:1",
			"3-е. Маккавеев 1:1",
			"3 Маккавеев 1:1",
			"3. Маккавеев 1:1",
			"Третья книга Маккавейская 1:1",
			"3 Макк 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (rus)", () => {
		assert.equal(p.parse("4я Маккавеев 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4я. Маккавеев 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4-я Маккавеев 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4-я. Маккавеев 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4е Маккавеев 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4е. Маккавеев 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4-е Маккавеев 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4-е. Маккавеев 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Маккавеев 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Маккавеев 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Макк 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (rus)", () => {
		const samples = [
			"4я Маккавеев 1:1",
			"4я. Маккавеев 1:1",
			"4-я Маккавеев 1:1",
			"4-я. Маккавеев 1:1",
			"4е Маккавеев 1:1",
			"4е. Маккавеев 1:1",
			"4-е Маккавеев 1:1",
			"4-е. Маккавеев 1:1",
			"4 Маккавеев 1:1",
			"4. Маккавеев 1:1",
			"4 Макк 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (rus)", () => {
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (rus)", () => {
		assert.equal(p.parse("Titus 1:1, главы 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 главы 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, глав 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 глав 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, гл. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 гл. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, гл 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 гл 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (rus)", () => {
		assert.equal(p.parse("Exod 1:1 стихи 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm стихи 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 стих 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm стих 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (rus)", () => {
		assert.equal(p.parse("Exod 1:1 и 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 и 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (rus)", () => {
		assert.equal(p.parse("Ps 3 надписаниях, 4:2, 5:надписаниях").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (rus)", () => {
		assert.equal(p.parse("Rev 3и далее, 4:2и далее").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (rus)", () => {
		assert.deepEqual(p.parse("Lev 1 (RUSV)").osis_and_translations(), [["Lev.1","RUSV"]]);
		assert.deepEqual(p.parse("Lev 1 (SZ)").osis_and_translations(), [["Lev.1","SZ"]]);
	});
});
describe("Parser helper should handle book ranges (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (rus)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1я послание Иоанна — 3я послание Иоанна").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (rus)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
describe("Custom tests (rus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should not read a verse number as the start of the next book's name", () => {
		assert.equal(p.parse("Быт 1:1 Езд 2:2").osis(), "Gen.1.1,Ezra.2.2");
		assert.equal(p.parse("Езд 1:1 Езд 2:2").osis(), "Ezra.1.1,Ezra.2.2");
	});
});
