import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ukr.js";

describe("Localized book John (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ukr)", () => {
		assert.equal(p.parse("Вiд Iвана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Івана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Іоана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Євангелія від св. Івана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Євангеліє від св. Йоана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Євангелія від св Івана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Євангеліє від св Йоана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jevanhelije vid Ivana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Євангелія від Івана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Євангеліє від Івана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Від Івана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Від Іоана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Йоана 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Йоан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ів 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ін 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ukr)", () => {
		const samples = [
			"Вiд Iвана 1:1",
			"Івана 1:1",
			"Іоана 1:1",
			"Євангелія від св. Івана 1:1",
			"Євангеліє від св. Йоана 1:1",
			"Євангелія від св Івана 1:1",
			"Євангеліє від св Йоана 1:1",
			"Jevanhelije vid Ivana 1:1",
			"Євангелія від Івана 1:1",
			"Євангеліє від Івана 1:1",
			"Від Івана 1:1",
			"Від Іоана 1:1",
			"Йоана 1:1",
			"John 1:1",
			"Йоан 1:1",
			"Ів 1:1",
			"Ін 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ukr)", () => {
		assert.equal(p.parse("Перша книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Перша. книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Перше книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Перше. книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1-ше книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1-ше. книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1-а книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1-а. книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1-е книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1-е. книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. книга Мойсеева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Buttja 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Буття 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 М 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Буг 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Бут 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ukr)", () => {
		const samples = [
			"Перша книга Мойсеева 1:1",
			"Перша. книга Мойсеева 1:1",
			"Перше книга Мойсеева 1:1",
			"Перше. книга Мойсеева 1:1",
			"1-ше книга Мойсеева 1:1",
			"1-ше. книга Мойсеева 1:1",
			"1-а книга Мойсеева 1:1",
			"1-а. книга Мойсеева 1:1",
			"1-е книга Мойсеева 1:1",
			"1-е. книга Мойсеева 1:1",
			"1 книга Мойсеева 1:1",
			"1. книга Мойсеева 1:1",
			"I книга Мойсеева 1:1",
			"I. книга Мойсеева 1:1",
			"Buttja 1:1",
			"Буття 1:1",
			"1 М 1:1",
			"Gen 1:1",
			"Буг 1:1",
			"Бут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ukr)", () => {
		assert.equal(p.parse("Друга книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Друга. книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Друге книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Друге. книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2-ге книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2-ге. книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2-а книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2-а. книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2-е книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2-е. книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. книга Мойсеева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Vyȟid 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Вихід 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 М 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Вих 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ukr)", () => {
		const samples = [
			"Друга книга Мойсеева 1:1",
			"Друга. книга Мойсеева 1:1",
			"Друге книга Мойсеева 1:1",
			"Друге. книга Мойсеева 1:1",
			"2-ге книга Мойсеева 1:1",
			"2-ге. книга Мойсеева 1:1",
			"2-а книга Мойсеева 1:1",
			"2-а. книга Мойсеева 1:1",
			"2-е книга Мойсеева 1:1",
			"2-е. книга Мойсеева 1:1",
			"2 книга Мойсеева 1:1",
			"2. книга Мойсеева 1:1",
			"II книга Мойсеева 1:1",
			"II. книга Мойсеева 1:1",
			"Vyȟid 1:1",
			"Вихід 1:1",
			"Exod 1:1",
			"2 М 1:1",
			"Вих 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ukr)", () => {
		assert.equal(p.parse("Третя книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Третя. книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Третє книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Третє. книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3-тє книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3-тє. книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3-а книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3-а. книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3-е книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3-е. книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. книга Мойсеева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levyt 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Левит 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 М 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Левіти 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ukr)", () => {
		const samples = [
			"Третя книга Мойсеева 1:1",
			"Третя. книга Мойсеева 1:1",
			"Третє книга Мойсеева 1:1",
			"Третє. книга Мойсеева 1:1",
			"3-тє книга Мойсеева 1:1",
			"3-тє. книга Мойсеева 1:1",
			"3-а книга Мойсеева 1:1",
			"3-а. книга Мойсеева 1:1",
			"3-е книга Мойсеева 1:1",
			"3-е. книга Мойсеева 1:1",
			"3 книга Мойсеева 1:1",
			"3. книга Мойсеева 1:1",
			"III книга Мойсеева 1:1",
			"III. книга Мойсеева 1:1",
			"Levyt 1:1",
			"Левит 1:1",
			"3 М 1:1",
			"Lev 1:1",
			"Левіти 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ukr)", () => {
		assert.equal(p.parse("Четверта книга Мойсеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Четверта. книга Мойсеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 книга Мойсеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. книга Мойсеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV книга Мойсеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. книга Мойсеева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Čysla 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Числа 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 М 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Чис 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ukr)", () => {
		const samples = [
			"Четверта книга Мойсеева 1:1",
			"Четверта. книга Мойсеева 1:1",
			"4 книга Мойсеева 1:1",
			"4. книга Мойсеева 1:1",
			"IV книга Мойсеева 1:1",
			"IV. книга Мойсеева 1:1",
			"Čysla 1:1",
			"Числа 1:1",
			"4 М 1:1",
			"Num 1:1",
			"Чис 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (ukr)", () => {
		assert.equal(p.parse("Бел і дракон 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Бел 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (ukr)", () => {
		const samples = [
			"Бел і дракон 1:1",
			"Bel 1:1",
			"Бел 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (ukr)", () => {
		assert.equal(p.parse("Премудрість Ісуса, сина Сирахова 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Книга Сираха 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Бен Сираха 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Еклесіаст 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Сираха 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Сир 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Мудр. Іс. Сираха 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (ukr)", () => {
		const samples = [
			"Премудрість Ісуса, сина Сирахова 1:1",
			"Книга Сираха 1:1",
			"Бен Сираха 1:1",
			"Еклесіаст 1:1",
			"Сираха 1:1",
			"Sir 1:1",
			"Сир 1:1",
			"Мудр. Іс. Сираха 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (ukr)", () => {
		assert.equal(p.parse("Книга Премудрості Соломона 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Премудрість Соломона 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Книга Мудрости 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Мудрости 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Прем 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Муд 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Мудр. Соломона 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (ukr)", () => {
		const samples = [
			"Книга Премудрості Соломона 1:1",
			"Премудрість Соломона 1:1",
			"Книга Мудрости 1:1",
			"Мудрости 1:1",
			"Прем 1:1",
			"Wis 1:1",
			"Муд 1:1",
			"Мудр. Соломона 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ukr)", () => {
		assert.equal(p.parse("Plač Jeremiï 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плач Єремії 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плач 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плач Єремiї 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ukr)", () => {
		const samples = [
			"Plač Jeremiï 1:1",
			"Плач Єремії 1:1",
			"Плач 1:1",
			"Lam 1:1",
			"Плач Єремiї 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (ukr)", () => {
		assert.equal(p.parse("Послання Єремії 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Лист Єремії 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Л. Єремії 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (ukr)", () => {
		const samples = [
			"Послання Єремії 1:1",
			"Лист Єремії 1:1",
			"EpJer 1:1",
			"Л. Єремії 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ukr)", () => {
		assert.equal(p.parse("Об'явлення св. Івана Богослова 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Об'явлення св. Йоана Богослова 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Об'явлення св Івана Богослова 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Об'явлення св Йоана Богослова 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ob'javlennja Ivana Bohoslova 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Об'явлення Івана Богослова 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Одкровення Івана Богослова 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Відкриття Івана 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Апока́ліпсис 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Апокáліпсис 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Апокалíпсис 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Апокаліпсис 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Об'явлення 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Одкриттє 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Об 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Одкровення Апостола Іоана 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Одкровення 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Обʼявлення 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ukr)", () => {
		const samples = [
			"Об'явлення св. Івана Богослова 1:1",
			"Об'явлення св. Йоана Богослова 1:1",
			"Об'явлення св Івана Богослова 1:1",
			"Об'явлення св Йоана Богослова 1:1",
			"Ob'javlennja Ivana Bohoslova 1:1",
			"Об'явлення Івана Богослова 1:1",
			"Одкровення Івана Богослова 1:1",
			"Відкриття Івана 1:1",
			"Апока́ліпсис 1:1",
			"Апокáліпсис 1:1",
			"Апокалíпсис 1:1",
			"Апокаліпсис 1:1",
			"Об'явлення 1:1",
			"Одкриттє 1:1",
			"Rev 1:1",
			"Об 1:1",
			"Одкровення Апостола Іоана 1:1",
			"Одкровення 1:1",
			"Обʼявлення 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (ukr)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (ukr)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ukr)", () => {
		assert.equal(p.parse("П'ята книга Мойсеева 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Povtorennja Zakonu 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Повторення Закону 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Второзаконня 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Повт. Закону 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Повт Закону 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Втор 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Повт 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 М 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Повторення 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ukr)", () => {
		const samples = [
			"П'ята книга Мойсеева 1:1",
			"Povtorennja Zakonu 1:1",
			"Повторення Закону 1:1",
			"Второзаконня 1:1",
			"Повт. Закону 1:1",
			"Повт Закону 1:1",
			"Deut 1:1",
			"Втор 1:1",
			"Повт 1:1",
			"5 М 1:1",
			"Повторення 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ukr)", () => {
		assert.equal(p.parse("Книга Ісуса Навина 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ісуса Навина 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Книга Єгошуї 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Isus Navyn 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ісус Навин 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Єгошуї 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("І. Нав 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("І Нав 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Нав 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Єг 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iсус Навин 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("І.Навина 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ukr)", () => {
		const samples = [
			"Книга Ісуса Навина 1:1",
			"Ісуса Навина 1:1",
			"Книга Єгошуї 1:1",
			"Isus Navyn 1:1",
			"Ісус Навин 1:1",
			"Єгошуї 1:1",
			"І. Нав 1:1",
			"І Нав 1:1",
			"Josh 1:1",
			"Нав 1:1",
			"Єг 1:1",
			"Iсус Навин 1:1",
			"І.Навина 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ukr)", () => {
		assert.equal(p.parse("Knyha Suddiv 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Книга Суддів 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Суддів 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Суд 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Книга Суддiв 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ukr)", () => {
		const samples = [
			"Knyha Suddiv 1:1",
			"Книга Суддів 1:1",
			"Суддів 1:1",
			"Judg 1:1",
			"Суд 1:1",
			"Книга Суддiв 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ukr)", () => {
		assert.equal(p.parse("Книга Рут 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ukr)", () => {
		const samples = [
			"Книга Рут 1:1",
			"Ruth 1:1",
			"Rut 1:1",
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (ukr)", () => {
		assert.equal(p.parse("1 Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Езд 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Перша Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Перша Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Перша. Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Перша. Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Перше Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Перше Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Перше. Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Перше. Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1-ше Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1-ше Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1-ше. Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1-ше. Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1-а Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1-а Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1-а. Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1-а. Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1-е Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1-е Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1-е. Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1-е. Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ездри 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ездра 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ездри 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (ukr)", () => {
		const samples = [
			"1 Ездри 1:1",
			"1 Езд 1:1",
			"1Esd 1:1",
			"Перша Ездра 1:1",
			"Перша Ездри 1:1",
			"Перша. Ездра 1:1",
			"Перша. Ездри 1:1",
			"Перше Ездра 1:1",
			"Перше Ездри 1:1",
			"Перше. Ездра 1:1",
			"Перше. Ездри 1:1",
			"1-ше Ездра 1:1",
			"1-ше Ездри 1:1",
			"1-ше. Ездра 1:1",
			"1-ше. Ездри 1:1",
			"1-а Ездра 1:1",
			"1-а Ездри 1:1",
			"1-а. Ездра 1:1",
			"1-а. Ездри 1:1",
			"1-е Ездра 1:1",
			"1-е Ездри 1:1",
			"1-е. Ездра 1:1",
			"1-е. Ездри 1:1",
			"1 Ездра 1:1",
			"1. Ездра 1:1",
			"1. Ездри 1:1",
			"I Ездра 1:1",
			"I Ездри 1:1",
			"I. Ездра 1:1",
			"I. Ездри 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (ukr)", () => {
		assert.equal(p.parse("Друга книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друга. книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друге книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друге. книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-ге книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-ге. книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-а книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-а. книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-е книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-е. книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. книга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Езд 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друга Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друга Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друга. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друга. Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друге Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друге Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друге. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друге. Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-ге Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-ге Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-ге. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-ге. Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-а Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-а Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-а. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-а. Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-е Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-е Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-е. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2-е. Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ездра 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ездри 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3 Ездри 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (ukr)", () => {
		const samples = [
			"Друга книга Ездри 1:1",
			"Друга. книга Ездри 1:1",
			"Друге книга Ездри 1:1",
			"Друге. книга Ездри 1:1",
			"2-ге книга Ездри 1:1",
			"2-ге. книга Ездри 1:1",
			"2-а книга Ездри 1:1",
			"2-а. книга Ездри 1:1",
			"2-е книга Ездри 1:1",
			"2-е. книга Ездри 1:1",
			"2 книга Ездри 1:1",
			"2. книга Ездри 1:1",
			"II книга Ездри 1:1",
			"II. книга Ездри 1:1",
			"2 Ездри 1:1",
			"2 Езд 1:1",
			"2Esd 1:1",
			"Друга Ездра 1:1",
			"Друга Ездри 1:1",
			"Друга. Ездра 1:1",
			"Друга. Ездри 1:1",
			"Друге Ездра 1:1",
			"Друге Ездри 1:1",
			"Друге. Ездра 1:1",
			"Друге. Ездри 1:1",
			"2-ге Ездра 1:1",
			"2-ге Ездри 1:1",
			"2-ге. Ездра 1:1",
			"2-ге. Ездри 1:1",
			"2-а Ездра 1:1",
			"2-а Ездри 1:1",
			"2-а. Ездра 1:1",
			"2-а. Ездри 1:1",
			"2-е Ездра 1:1",
			"2-е Ездри 1:1",
			"2-е. Ездра 1:1",
			"2-е. Ездри 1:1",
			"2 Ездра 1:1",
			"2. Ездра 1:1",
			"2. Ездри 1:1",
			"II Ездра 1:1",
			"II Ездри 1:1",
			"II. Ездра 1:1",
			"II. Ездри 1:1",
			"3 Ездри 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ukr)", () => {
		assert.equal(p.parse("Ездра 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ездри 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Книга Ездри 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Книга Езри 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezdra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Єздри 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езри 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Єзд 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езд 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ukr)", () => {
		const samples = [
			"Ездра 1:1",
			"Ездри 1:1",
			"Книга Ездри 1:1",
			"Книга Езри 1:1",
			"Ezdra 1:1",
			"Єздри 1:1",
			"Ezra 1:1",
			"Езри 1:1",
			"Єзд 1:1",
			"Езд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ukr)", () => {
		assert.equal(p.parse("Книга пророка Ісаї 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Книга Ісайї 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ісая 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ісаї 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Іс 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iсая 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ukr)", () => {
		const samples = [
			"Книга пророка Ісаї 1:1",
			"Книга Ісайї 1:1",
			"Isaja 1:1",
			"Ісая 1:1",
			"Ісаї 1:1",
			"Isa 1:1",
			"Іс 1:1",
			"Iсая 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ukr)", () => {
		assert.equal(p.parse("Перша книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перша Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перша Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перша Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перша Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перша. книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перша. Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перша. Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перша. Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перша. Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перше книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перше Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перше Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перше Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перше Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перше. книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перше. Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перше. Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перше. Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Перше. Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-ше книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-ше Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-ше Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-ше Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-ше Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-ше. книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-ше. Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-ше. Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-ше. Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-ше. Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-а книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-а Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-а Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-а Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-а Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-а. книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-а. Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-а. Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-а. Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-а. Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е. книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е. Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е. Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е. Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-е. Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. книга Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Книга Самуїла 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Самуїлова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuïl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Самуїл 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Сам 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Самуїла 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ukr)", () => {
		const samples = [
			"Перша книга Самуїлова 1:1",
			"Перша Книга Самуїла 1:1",
			"Перша Самуїлова 1:1",
			"Перша Samuïl 1:1",
			"Перша Самуїл 1:1",
			"Перша. книга Самуїлова 1:1",
			"Перша. Книга Самуїла 1:1",
			"Перша. Самуїлова 1:1",
			"Перша. Samuïl 1:1",
			"Перша. Самуїл 1:1",
			"Перше книга Самуїлова 1:1",
			"Перше Книга Самуїла 1:1",
			"Перше Самуїлова 1:1",
			"Перше Samuïl 1:1",
			"Перше Самуїл 1:1",
			"Перше. книга Самуїлова 1:1",
			"Перше. Книга Самуїла 1:1",
			"Перше. Самуїлова 1:1",
			"Перше. Samuïl 1:1",
			"Перше. Самуїл 1:1",
			"1-ше книга Самуїлова 1:1",
			"1-ше Книга Самуїла 1:1",
			"1-ше Самуїлова 1:1",
			"1-ше Samuïl 1:1",
			"1-ше Самуїл 1:1",
			"1-ше. книга Самуїлова 1:1",
			"1-ше. Книга Самуїла 1:1",
			"1-ше. Самуїлова 1:1",
			"1-ше. Samuïl 1:1",
			"1-ше. Самуїл 1:1",
			"1-а книга Самуїлова 1:1",
			"1-а Книга Самуїла 1:1",
			"1-а Самуїлова 1:1",
			"1-а Samuïl 1:1",
			"1-а Самуїл 1:1",
			"1-а. книга Самуїлова 1:1",
			"1-а. Книга Самуїла 1:1",
			"1-а. Самуїлова 1:1",
			"1-а. Samuïl 1:1",
			"1-а. Самуїл 1:1",
			"1-е книга Самуїлова 1:1",
			"1-е Книга Самуїла 1:1",
			"1-е Самуїлова 1:1",
			"1-е Samuïl 1:1",
			"1-е Самуїл 1:1",
			"1-е. книга Самуїлова 1:1",
			"1-е. Книга Самуїла 1:1",
			"1-е. Самуїлова 1:1",
			"1-е. Samuïl 1:1",
			"1-е. Самуїл 1:1",
			"1 книга Самуїлова 1:1",
			"1 Книга Самуїла 1:1",
			"1 Самуїлова 1:1",
			"1 Samuïl 1:1",
			"1 Самуїл 1:1",
			"1. книга Самуїлова 1:1",
			"1. Книга Самуїла 1:1",
			"1. Самуїлова 1:1",
			"1. Samuïl 1:1",
			"1. Самуїл 1:1",
			"I книга Самуїлова 1:1",
			"I Книга Самуїла 1:1",
			"I Самуїлова 1:1",
			"I Samuïl 1:1",
			"I Самуїл 1:1",
			"I. книга Самуїлова 1:1",
			"I. Книга Самуїла 1:1",
			"I. Самуїлова 1:1",
			"I. Samuïl 1:1",
			"I. Самуїл 1:1",
			"1 Сам 1:1",
			"1Sam 1:1",
			"1 Самуїла 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ukr)", () => {
		assert.equal(p.parse("Друга книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга. книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга. Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга. Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга. Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга. Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друге книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друге Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друге Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друге Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друге Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друге. книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друге. Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друге. Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друге. Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друге. Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-ге книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-ге Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-ге Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-ге Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-ге Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-ге. книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-ге. Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-ге. Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-ге. Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-ге. Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-а книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-а Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-а Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-а Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-а Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-а. книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-а. Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-а. Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-а. Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-а. Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е. книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е. Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е. Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е. Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-е. Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. книга Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Книга Самуїла 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Самуїлова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuïl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Самуїл 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Сам 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Самуїла 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ukr)", () => {
		const samples = [
			"Друга книга Самуїлова 1:1",
			"Друга Книга Самуїла 1:1",
			"Друга Самуїлова 1:1",
			"Друга Samuïl 1:1",
			"Друга Самуїл 1:1",
			"Друга. книга Самуїлова 1:1",
			"Друга. Книга Самуїла 1:1",
			"Друга. Самуїлова 1:1",
			"Друга. Samuïl 1:1",
			"Друга. Самуїл 1:1",
			"Друге книга Самуїлова 1:1",
			"Друге Книга Самуїла 1:1",
			"Друге Самуїлова 1:1",
			"Друге Samuïl 1:1",
			"Друге Самуїл 1:1",
			"Друге. книга Самуїлова 1:1",
			"Друге. Книга Самуїла 1:1",
			"Друге. Самуїлова 1:1",
			"Друге. Samuïl 1:1",
			"Друге. Самуїл 1:1",
			"2-ге книга Самуїлова 1:1",
			"2-ге Книга Самуїла 1:1",
			"2-ге Самуїлова 1:1",
			"2-ге Samuïl 1:1",
			"2-ге Самуїл 1:1",
			"2-ге. книга Самуїлова 1:1",
			"2-ге. Книга Самуїла 1:1",
			"2-ге. Самуїлова 1:1",
			"2-ге. Samuïl 1:1",
			"2-ге. Самуїл 1:1",
			"2-а книга Самуїлова 1:1",
			"2-а Книга Самуїла 1:1",
			"2-а Самуїлова 1:1",
			"2-а Samuïl 1:1",
			"2-а Самуїл 1:1",
			"2-а. книга Самуїлова 1:1",
			"2-а. Книга Самуїла 1:1",
			"2-а. Самуїлова 1:1",
			"2-а. Samuïl 1:1",
			"2-а. Самуїл 1:1",
			"2-е книга Самуїлова 1:1",
			"2-е Книга Самуїла 1:1",
			"2-е Самуїлова 1:1",
			"2-е Samuïl 1:1",
			"2-е Самуїл 1:1",
			"2-е. книга Самуїлова 1:1",
			"2-е. Книга Самуїла 1:1",
			"2-е. Самуїлова 1:1",
			"2-е. Samuïl 1:1",
			"2-е. Самуїл 1:1",
			"2 книга Самуїлова 1:1",
			"2 Книга Самуїла 1:1",
			"2 Самуїлова 1:1",
			"2 Samuïl 1:1",
			"2 Самуїл 1:1",
			"2. книга Самуїлова 1:1",
			"2. Книга Самуїла 1:1",
			"2. Самуїлова 1:1",
			"2. Samuïl 1:1",
			"2. Самуїл 1:1",
			"II книга Самуїлова 1:1",
			"II Книга Самуїла 1:1",
			"II Самуїлова 1:1",
			"II Samuïl 1:1",
			"II Самуїл 1:1",
			"II. книга Самуїлова 1:1",
			"II. Книга Самуїла 1:1",
			"II. Самуїлова 1:1",
			"II. Samuïl 1:1",
			"II. Самуїл 1:1",
			"2 Сам 1:1",
			"2Sam 1:1",
			"2 Самуїла 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ukr)", () => {
		assert.equal(p.parse("Перша книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Перша Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Перша царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Перша. книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Перша. Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Перша. царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Перше книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Перше Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Перше царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Перше. книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Перше. Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Перше. царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-ше книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-ше Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-ше царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-ше. книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-ше. Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-ше. царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-а книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-а Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-а царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-а. книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-а. Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-а. царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-е книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-е Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-е царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-е. книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-е. Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-е. царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. книга царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Cariv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Третя Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Третя. Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Третє Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Третє. Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-тє Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-тє. Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-а Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-а. Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-е Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3-е. Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III. Царів 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-а царiв 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ukr)", () => {
		const samples = [
			"Перша книга царів 1:1",
			"Перша Cariv 1:1",
			"Перша царів 1:1",
			"Перша. книга царів 1:1",
			"Перша. Cariv 1:1",
			"Перша. царів 1:1",
			"Перше книга царів 1:1",
			"Перше Cariv 1:1",
			"Перше царів 1:1",
			"Перше. книга царів 1:1",
			"Перше. Cariv 1:1",
			"Перше. царів 1:1",
			"1-ше книга царів 1:1",
			"1-ше Cariv 1:1",
			"1-ше царів 1:1",
			"1-ше. книга царів 1:1",
			"1-ше. Cariv 1:1",
			"1-ше. царів 1:1",
			"1-а книга царів 1:1",
			"1-а Cariv 1:1",
			"1-а царів 1:1",
			"1-а. книга царів 1:1",
			"1-а. Cariv 1:1",
			"1-а. царів 1:1",
			"1-е книга царів 1:1",
			"1-е Cariv 1:1",
			"1-е царів 1:1",
			"1-е. книга царів 1:1",
			"1-е. Cariv 1:1",
			"1-е. царів 1:1",
			"1 книга царів 1:1",
			"1 Cariv 1:1",
			"1 царів 1:1",
			"1. книга царів 1:1",
			"1. Cariv 1:1",
			"1. царів 1:1",
			"I книга царів 1:1",
			"I Cariv 1:1",
			"I царів 1:1",
			"I. книга царів 1:1",
			"I. Cariv 1:1",
			"I. царів 1:1",
			"Третя Царів 1:1",
			"Третя. Царів 1:1",
			"Третє Царів 1:1",
			"Третє. Царів 1:1",
			"3-тє Царів 1:1",
			"3-тє. Царів 1:1",
			"3-а Царів 1:1",
			"3-а. Царів 1:1",
			"3-е Царів 1:1",
			"3-е. Царів 1:1",
			"3 Царів 1:1",
			"3. Царів 1:1",
			"III Царів 1:1",
			"III. Царів 1:1",
			"1 Цар 1:1",
			"1Kgs 1:1",
			"1-а царiв 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ukr)", () => {
		assert.equal(p.parse("Друга книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга. книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга. Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга. царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друге книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друге Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друге царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друге. книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друге. Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друге. царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-ге книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-ге Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-ге царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-ге. книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-ге. Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-ге. царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-а книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-а Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-а царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-а. книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-а. Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-а. царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-е книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-е Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-е царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-е. книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-е. Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-е. царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. книга царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Cariv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четверта Царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четверта. Царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV Царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV. Царів 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-а царiв 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ukr)", () => {
		const samples = [
			"Друга книга царів 1:1",
			"Друга Cariv 1:1",
			"Друга царів 1:1",
			"Друга. книга царів 1:1",
			"Друга. Cariv 1:1",
			"Друга. царів 1:1",
			"Друге книга царів 1:1",
			"Друге Cariv 1:1",
			"Друге царів 1:1",
			"Друге. книга царів 1:1",
			"Друге. Cariv 1:1",
			"Друге. царів 1:1",
			"2-ге книга царів 1:1",
			"2-ге Cariv 1:1",
			"2-ге царів 1:1",
			"2-ге. книга царів 1:1",
			"2-ге. Cariv 1:1",
			"2-ге. царів 1:1",
			"2-а книга царів 1:1",
			"2-а Cariv 1:1",
			"2-а царів 1:1",
			"2-а. книга царів 1:1",
			"2-а. Cariv 1:1",
			"2-а. царів 1:1",
			"2-е книга царів 1:1",
			"2-е Cariv 1:1",
			"2-е царів 1:1",
			"2-е. книга царів 1:1",
			"2-е. Cariv 1:1",
			"2-е. царів 1:1",
			"2 книга царів 1:1",
			"2 Cariv 1:1",
			"2 царів 1:1",
			"2. книга царів 1:1",
			"2. Cariv 1:1",
			"2. царів 1:1",
			"II книга царів 1:1",
			"II Cariv 1:1",
			"II царів 1:1",
			"II. книга царів 1:1",
			"II. Cariv 1:1",
			"II. царів 1:1",
			"Четверта Царів 1:1",
			"Четверта. Царів 1:1",
			"4 Царів 1:1",
			"4. Царів 1:1",
			"IV Царів 1:1",
			"IV. Царів 1:1",
			"2 Цар 1:1",
			"2Kgs 1:1",
			"2-а царiв 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ukr)", () => {
		assert.equal(p.parse("Перша книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша. книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша. книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша. Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша. Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша. Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша. хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перша. Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше. книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше. книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше. Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше. Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше. Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше. хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Перше. Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше. книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше. книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше. Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше. Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше. Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше. хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-ше. Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а. книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а. книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а. Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а. Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а. Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а. хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а. Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е. книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е. книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е. Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е. Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е. Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е. хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-е. Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. книга хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. книга хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Літопису 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Ȟroniky 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Хроніка 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. хроніки 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Хронік 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Хр 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-а хронiки 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ukr)", () => {
		const samples = [
			"Перша книга хроніки 1:1",
			"Перша книга хронік 1:1",
			"Перша Літопису 1:1",
			"Перша Ȟroniky 1:1",
			"Перша Хроніка 1:1",
			"Перша хроніки 1:1",
			"Перша Хронік 1:1",
			"Перша. книга хроніки 1:1",
			"Перша. книга хронік 1:1",
			"Перша. Літопису 1:1",
			"Перша. Ȟroniky 1:1",
			"Перша. Хроніка 1:1",
			"Перша. хроніки 1:1",
			"Перша. Хронік 1:1",
			"Перше книга хроніки 1:1",
			"Перше книга хронік 1:1",
			"Перше Літопису 1:1",
			"Перше Ȟroniky 1:1",
			"Перше Хроніка 1:1",
			"Перше хроніки 1:1",
			"Перше Хронік 1:1",
			"Перше. книга хроніки 1:1",
			"Перше. книга хронік 1:1",
			"Перше. Літопису 1:1",
			"Перше. Ȟroniky 1:1",
			"Перше. Хроніка 1:1",
			"Перше. хроніки 1:1",
			"Перше. Хронік 1:1",
			"1-ше книга хроніки 1:1",
			"1-ше книга хронік 1:1",
			"1-ше Літопису 1:1",
			"1-ше Ȟroniky 1:1",
			"1-ше Хроніка 1:1",
			"1-ше хроніки 1:1",
			"1-ше Хронік 1:1",
			"1-ше. книга хроніки 1:1",
			"1-ше. книга хронік 1:1",
			"1-ше. Літопису 1:1",
			"1-ше. Ȟroniky 1:1",
			"1-ше. Хроніка 1:1",
			"1-ше. хроніки 1:1",
			"1-ше. Хронік 1:1",
			"1-а книга хроніки 1:1",
			"1-а книга хронік 1:1",
			"1-а Літопису 1:1",
			"1-а Ȟroniky 1:1",
			"1-а Хроніка 1:1",
			"1-а хроніки 1:1",
			"1-а Хронік 1:1",
			"1-а. книга хроніки 1:1",
			"1-а. книга хронік 1:1",
			"1-а. Літопису 1:1",
			"1-а. Ȟroniky 1:1",
			"1-а. Хроніка 1:1",
			"1-а. хроніки 1:1",
			"1-а. Хронік 1:1",
			"1-е книга хроніки 1:1",
			"1-е книга хронік 1:1",
			"1-е Літопису 1:1",
			"1-е Ȟroniky 1:1",
			"1-е Хроніка 1:1",
			"1-е хроніки 1:1",
			"1-е Хронік 1:1",
			"1-е. книга хроніки 1:1",
			"1-е. книга хронік 1:1",
			"1-е. Літопису 1:1",
			"1-е. Ȟroniky 1:1",
			"1-е. Хроніка 1:1",
			"1-е. хроніки 1:1",
			"1-е. Хронік 1:1",
			"1 книга хроніки 1:1",
			"1 книга хронік 1:1",
			"1 Літопису 1:1",
			"1 Ȟroniky 1:1",
			"1 Хроніка 1:1",
			"1 хроніки 1:1",
			"1 Хронік 1:1",
			"1. книга хроніки 1:1",
			"1. книга хронік 1:1",
			"1. Літопису 1:1",
			"1. Ȟroniky 1:1",
			"1. Хроніка 1:1",
			"1. хроніки 1:1",
			"1. Хронік 1:1",
			"I книга хроніки 1:1",
			"I книга хронік 1:1",
			"I Літопису 1:1",
			"I Ȟroniky 1:1",
			"I Хроніка 1:1",
			"I хроніки 1:1",
			"I Хронік 1:1",
			"I. книга хроніки 1:1",
			"I. книга хронік 1:1",
			"I. Літопису 1:1",
			"I. Ȟroniky 1:1",
			"I. Хроніка 1:1",
			"I. хроніки 1:1",
			"I. Хронік 1:1",
			"1 Хр 1:1",
			"1Chr 1:1",
			"1-а хронiки 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ukr)", () => {
		assert.equal(p.parse("Друга книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге. книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге. книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге. Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге. Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге. Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге. хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друге. Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге. книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге. книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге. Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге. Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге. Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге. хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-ге. Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а. книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а. книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а. Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а. Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а. Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а. хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а. Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е. книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е. книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е. Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е. Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е. Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е. хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-е. Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. книга хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. книга хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Літопису 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Ȟroniky 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Хроніка 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. хроніки 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Хронік 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Хр 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2-а хронiки 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ukr)", () => {
		const samples = [
			"Друга книга хроніки 1:1",
			"Друга книга хронік 1:1",
			"Друга Літопису 1:1",
			"Друга Ȟroniky 1:1",
			"Друга Хроніка 1:1",
			"Друга хроніки 1:1",
			"Друга Хронік 1:1",
			"Друга. книга хроніки 1:1",
			"Друга. книга хронік 1:1",
			"Друга. Літопису 1:1",
			"Друга. Ȟroniky 1:1",
			"Друга. Хроніка 1:1",
			"Друга. хроніки 1:1",
			"Друга. Хронік 1:1",
			"Друге книга хроніки 1:1",
			"Друге книга хронік 1:1",
			"Друге Літопису 1:1",
			"Друге Ȟroniky 1:1",
			"Друге Хроніка 1:1",
			"Друге хроніки 1:1",
			"Друге Хронік 1:1",
			"Друге. книга хроніки 1:1",
			"Друге. книга хронік 1:1",
			"Друге. Літопису 1:1",
			"Друге. Ȟroniky 1:1",
			"Друге. Хроніка 1:1",
			"Друге. хроніки 1:1",
			"Друге. Хронік 1:1",
			"2-ге книга хроніки 1:1",
			"2-ге книга хронік 1:1",
			"2-ге Літопису 1:1",
			"2-ге Ȟroniky 1:1",
			"2-ге Хроніка 1:1",
			"2-ге хроніки 1:1",
			"2-ге Хронік 1:1",
			"2-ге. книга хроніки 1:1",
			"2-ге. книга хронік 1:1",
			"2-ге. Літопису 1:1",
			"2-ге. Ȟroniky 1:1",
			"2-ге. Хроніка 1:1",
			"2-ге. хроніки 1:1",
			"2-ге. Хронік 1:1",
			"2-а книга хроніки 1:1",
			"2-а книга хронік 1:1",
			"2-а Літопису 1:1",
			"2-а Ȟroniky 1:1",
			"2-а Хроніка 1:1",
			"2-а хроніки 1:1",
			"2-а Хронік 1:1",
			"2-а. книга хроніки 1:1",
			"2-а. книга хронік 1:1",
			"2-а. Літопису 1:1",
			"2-а. Ȟroniky 1:1",
			"2-а. Хроніка 1:1",
			"2-а. хроніки 1:1",
			"2-а. Хронік 1:1",
			"2-е книга хроніки 1:1",
			"2-е книга хронік 1:1",
			"2-е Літопису 1:1",
			"2-е Ȟroniky 1:1",
			"2-е Хроніка 1:1",
			"2-е хроніки 1:1",
			"2-е Хронік 1:1",
			"2-е. книга хроніки 1:1",
			"2-е. книга хронік 1:1",
			"2-е. Літопису 1:1",
			"2-е. Ȟroniky 1:1",
			"2-е. Хроніка 1:1",
			"2-е. хроніки 1:1",
			"2-е. Хронік 1:1",
			"2 книга хроніки 1:1",
			"2 книга хронік 1:1",
			"2 Літопису 1:1",
			"2 Ȟroniky 1:1",
			"2 Хроніка 1:1",
			"2 хроніки 1:1",
			"2 Хронік 1:1",
			"2. книга хроніки 1:1",
			"2. книга хронік 1:1",
			"2. Літопису 1:1",
			"2. Ȟroniky 1:1",
			"2. Хроніка 1:1",
			"2. хроніки 1:1",
			"2. Хронік 1:1",
			"II книга хроніки 1:1",
			"II книга хронік 1:1",
			"II Літопису 1:1",
			"II Ȟroniky 1:1",
			"II Хроніка 1:1",
			"II хроніки 1:1",
			"II Хронік 1:1",
			"II. книга хроніки 1:1",
			"II. книга хронік 1:1",
			"II. Літопису 1:1",
			"II. Ȟroniky 1:1",
			"II. Хроніка 1:1",
			"II. хроніки 1:1",
			"II. Хронік 1:1",
			"2 Хр 1:1",
			"2Chr 1:1",
			"2-а хронiки 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ukr)", () => {
		assert.equal(p.parse("Книга Неемії 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neemija 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неемія 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неемії 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неємії 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неем 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неєм 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ukr)", () => {
		const samples = [
			"Книга Неемії 1:1",
			"Neemija 1:1",
			"Неемія 1:1",
			"Неемії 1:1",
			"Неємії 1:1",
			"Неем 1:1",
			"Неєм 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (ukr)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Естери 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (ukr)", () => {
		const samples = [
			"GkEsth 1:1",
			"Естери 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ukr)", () => {
		assert.equal(p.parse("Книга Естер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Книга Есфір 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Естер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Есфір 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ест 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ukr)", () => {
		const samples = [
			"Книга Естер 1:1",
			"Книга Есфір 1:1",
			"Ester 1:1",
			"Естер 1:1",
			"Есфір 1:1",
			"Esth 1:1",
			"Ест 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ukr)", () => {
		assert.equal(p.parse("Книга Іова 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Книга Йова 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Іова 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Йова 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jov 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Йов 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ukr)", () => {
		const samples = [
			"Книга Іова 1:1",
			"Книга Йова 1:1",
			"Іова 1:1",
			"Йова 1:1",
			"Job 1:1",
			"Jov 1:1",
			"Йов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ukr)", () => {
		assert.equal(p.parse("Псалом 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Книга Псалмів 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалти́р 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалмів 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmy 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалми 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Пс 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ukr)", () => {
		const samples = [
			"Псалом 1:1",
			"Книга Псалмів 1:1",
			"Псалти́р 1:1",
			"Псалмів 1:1",
			"Psalmy 1:1",
			"Псалми 1:1",
			"Ps 1:1",
			"Пс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (ukr)", () => {
		assert.equal(p.parse("Молитва Азарії 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (ukr)", () => {
		const samples = [
			"Молитва Азарії 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ukr)", () => {
		assert.equal(p.parse("Приповiстi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Книга Приказок 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Книга Приповістей Соломонових 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Книга Приказок Соломонових 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Приповістей соломонових 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Притчі Соломона 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Приповістей 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prypovisti 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Приповідок 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Приповісті 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Приказки 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Приказок 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Притчі 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Притч 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Пр 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ukr)", () => {
		const samples = [
			"Приповiстi 1:1",
			"Книга Приказок 1:1",
			"Книга Приповістей Соломонових 1:1",
			"Книга Приказок Соломонових 1:1",
			"Приповістей соломонових 1:1",
			"Притчі Соломона 1:1",
			"Приповістей 1:1",
			"Prypovisti 1:1",
			"Приповідок 1:1",
			"Приповісті 1:1",
			"Приказки 1:1",
			"Приказок 1:1",
			"Притчі 1:1",
			"Притч 1:1",
			"Prov 1:1",
			"Пр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ukr)", () => {
		assert.equal(p.parse("Книга Екклезіястова 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Книга Еклезіястова 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Екклезіястова 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Еклезіястова 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Проповідника 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ekklezijast 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Екклезіяста 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Екклезіаст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Екклезіяст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Коге́лет 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Еккл 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Екл 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Екклезiяст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Екклезіаста 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Еклезіаста 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ukr)", () => {
		const samples = [
			"Книга Екклезіястова 1:1",
			"Книга Еклезіястова 1:1",
			"Екклезіястова 1:1",
			"Еклезіястова 1:1",
			"Проповідника 1:1",
			"Ekklezijast 1:1",
			"Екклезіяста 1:1",
			"Екклезіаст 1:1",
			"Екклезіяст 1:1",
			"Коге́лет 1:1",
			"Eccl 1:1",
			"Еккл 1:1",
			"Екл 1:1",
			"Екклезiяст 1:1",
			"Екклезіаста 1:1",
			"Еклезіаста 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (ukr)", () => {
		assert.equal(p.parse("Пісня трьох отроків 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (ukr)", () => {
		const samples = [
			"Пісня трьох отроків 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ukr)", () => {
		assert.equal(p.parse("Книга Пісні Пісень Соломона 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Пісня над піснями Соломона 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Pisnja nad pisnjamy 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Пісня над піснями 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Пісня Пісней 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Пісні Пісень 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("П. П. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("П. П 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Пісн 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("П П. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("П П 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Пiсня над пiснями 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("П. Пісень 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Пісня Пісень 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ukr)", () => {
		const samples = [
			"Книга Пісні Пісень Соломона 1:1",
			"Пісня над піснями Соломона 1:1",
			"Pisnja nad pisnjamy 1:1",
			"Пісня над піснями 1:1",
			"Пісня Пісней 1:1",
			"Пісні Пісень 1:1",
			"П. П. 1:1",
			"Song 1:1",
			"П. П 1:1",
			"Пісн 1:1",
			"П П. 1:1",
			"П П 1:1",
			"Пiсня над пiснями 1:1",
			"П. Пісень 1:1",
			"Пісня Пісень 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ukr)", () => {
		assert.equal(p.parse("Книга пророка Єремії 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremija 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Єремія 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Єремії 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Єр 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Єремiя 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ukr)", () => {
		const samples = [
			"Книга пророка Єремії 1:1",
			"Jeremija 1:1",
			"Єремія 1:1",
			"Єремії 1:1",
			"Jer 1:1",
			"Єр 1:1",
			"Єремiя 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ukr)", () => {
		assert.equal(p.parse("Книга Пророка Езекиїла 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Книга пророка Єзекіїля 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Jezekiïl' 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Єзекіїла 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Єзекіїль 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Єзекіїля 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езекиїла 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Єз 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Єзекiїль 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ukr)", () => {
		const samples = [
			"Книга Пророка Езекиїла 1:1",
			"Книга пророка Єзекіїля 1:1",
			"Jezekiïl' 1:1",
			"Єзекіїла 1:1",
			"Єзекіїль 1:1",
			"Єзекіїля 1:1",
			"Езекиїла 1:1",
			"Ezek 1:1",
			"Єз 1:1",
			"Єзекiїль 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ukr)", () => {
		assert.equal(p.parse("Книга пророка Даниїла 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Даниїла 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danyïl 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Даниїл 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ukr)", () => {
		const samples = [
			"Книга пророка Даниїла 1:1",
			"Даниїла 1:1",
			"Danyïl 1:1",
			"Даниїл 1:1",
			"Dan 1:1",
			"Дан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ukr)", () => {
		assert.equal(p.parse("Книга пророка Осії 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Osija 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Осія 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Осії 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ос 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Осiя 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ukr)", () => {
		const samples = [
			"Книга пророка Осії 1:1",
			"Osija 1:1",
			"Осія 1:1",
			"Осії 1:1",
			"Hos 1:1",
			"Ос 1:1",
			"Осiя 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ukr)", () => {
		assert.equal(p.parse("Книга пророка Йоіла 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Книга Йоіла 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Йоіла 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Йоїла 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joïl 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Йоіл 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Йоїл 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Йоїн 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ukr)", () => {
		const samples = [
			"Книга пророка Йоіла 1:1",
			"Книга Йоіла 1:1",
			"Йоіла 1:1",
			"Йоїла 1:1",
			"Joel 1:1",
			"Joïl 1:1",
			"Йоіл 1:1",
			"Йоїл 1:1",
			"Йоїн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ukr)", () => {
		assert.equal(p.parse("Книга пророка Амоса 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амоса 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ам 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ukr)", () => {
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
describe("Localized book Obad (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ukr)", () => {
		assert.equal(p.parse("Книга пророка Авдія 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Книга пророка Овдія 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ovdij 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авдія 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Овдій 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Овдія 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Овд 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ов 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Овдiй 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ukr)", () => {
		const samples = [
			"Книга пророка Авдія 1:1",
			"Книга пророка Овдія 1:1",
			"Ovdij 1:1",
			"Авдія 1:1",
			"Овдій 1:1",
			"Овдія 1:1",
			"Obad 1:1",
			"Овд 1:1",
			"Ов 1:1",
			"Овдiй 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ukr)", () => {
		assert.equal(p.parse("Книга пророка Йони 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Йона 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Йони 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ukr)", () => {
		const samples = [
			"Книга пророка Йони 1:1",
			"Jonah 1:1",
			"Jona 1:1",
			"Йона 1:1",
			"Йони 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ukr)", () => {
		assert.equal(p.parse("Книга пророка Михея 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Книга пророка Міхея 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Myȟej 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Михей 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Михея 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Міхея 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мих 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Міх 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ukr)", () => {
		const samples = [
			"Книга пророка Михея 1:1",
			"Книга пророка Міхея 1:1",
			"Myȟej 1:1",
			"Михей 1:1",
			"Михея 1:1",
			"Міхея 1:1",
			"Mic 1:1",
			"Мих 1:1",
			"Міх 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ukr)", () => {
		assert.equal(p.parse("Книга пророка Наума 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Наума 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Наум 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ukr)", () => {
		const samples = [
			"Книга пророка Наума 1:1",
			"Наума 1:1",
			"Naum 1:1",
			"Наум 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ukr)", () => {
		assert.equal(p.parse("Книга пророка Авакума 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Аваккума 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авакума 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Avakum 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авакум 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ав 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Аввакума 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ukr)", () => {
		const samples = [
			"Книга пророка Авакума 1:1",
			"Аваккума 1:1",
			"Авакума 1:1",
			"Avakum 1:1",
			"Авакум 1:1",
			"Hab 1:1",
			"Ав 1:1",
			"Аввакума 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ukr)", () => {
		assert.equal(p.parse("Книга пророка Софонії 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofonija 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Софонія 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Софонії 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Соф 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Софонiя 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ukr)", () => {
		const samples = [
			"Книга пророка Софонії 1:1",
			"Sofonija 1:1",
			"Софонія 1:1",
			"Софонії 1:1",
			"Zeph 1:1",
			"Соф 1:1",
			"Софонiя 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ukr)", () => {
		assert.equal(p.parse("Книга пророка Огія 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Книга Огія 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Аггея 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ohij 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Огій 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Огія 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Оґія 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ог 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Огiй 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ukr)", () => {
		const samples = [
			"Книга пророка Огія 1:1",
			"Книга Огія 1:1",
			"Аггея 1:1",
			"Ohij 1:1",
			"Огій 1:1",
			"Огія 1:1",
			"Оґія 1:1",
			"Hag 1:1",
			"Ог 1:1",
			"Огiй 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ukr)", () => {
		assert.equal(p.parse("Книга пророка Захарія 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Книга Захарії 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaȟarij 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Захарій 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Захарія 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Захарії 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зах 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Захарiя 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ukr)", () => {
		const samples = [
			"Книга пророка Захарія 1:1",
			"Книга Захарії 1:1",
			"Zaȟarij 1:1",
			"Захарій 1:1",
			"Захарія 1:1",
			"Захарії 1:1",
			"Zech 1:1",
			"Зах 1:1",
			"Захарiя 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ukr)", () => {
		assert.equal(p.parse("Книга пророка Малахії 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Книга Малахії 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malaȟija 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малахія 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малахії 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малахiї 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ukr)", () => {
		const samples = [
			"Книга пророка Малахії 1:1",
			"Книга Малахії 1:1",
			"Malaȟija 1:1",
			"Малахія 1:1",
			"Малахії 1:1",
			"Mal 1:1",
			"Мал 1:1",
			"Малахiї 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ukr)", () => {
		assert.equal(p.parse("Євангелія від св. Матвія 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Євангеліє від св. Матвія 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Jevanhelije vid Matvija 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Євангелія від св Матвія 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Євангеліє від св Матвія 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Євангелія від Матвія 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Євангеліє від Матвія 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Євангеліє від Матея 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Від Матвія 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матвія 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мат 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мт 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Вiд Матвiя 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ukr)", () => {
		const samples = [
			"Євангелія від св. Матвія 1:1",
			"Євангеліє від св. Матвія 1:1",
			"Jevanhelije vid Matvija 1:1",
			"Євангелія від св Матвія 1:1",
			"Євангеліє від св Матвія 1:1",
			"Євангелія від Матвія 1:1",
			"Євангеліє від Матвія 1:1",
			"Євангеліє від Матея 1:1",
			"Від Матвія 1:1",
			"Матвія 1:1",
			"Матей 1:1",
			"Matt 1:1",
			"Мат 1:1",
			"Мт 1:1",
			"Вiд Матвiя 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (ukr)", () => {
		assert.equal(p.parse("Перша книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Перша Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Перша. книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Перша. Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Перше книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Перше Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Перше. книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Перше. Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-ше книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-ше Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-ше. книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-ше. Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-а книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-а Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-а. книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-а. Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-е книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-е Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-е. книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1-е. Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. книга Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Макавеїв 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Мак 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Мк 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Маккавеїв 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (ukr)", () => {
		const samples = [
			"Перша книга Макавеїв 1:1",
			"Перша Макавеїв 1:1",
			"Перша. книга Макавеїв 1:1",
			"Перша. Макавеїв 1:1",
			"Перше книга Макавеїв 1:1",
			"Перше Макавеїв 1:1",
			"Перше. книга Макавеїв 1:1",
			"Перше. Макавеїв 1:1",
			"1-ше книга Макавеїв 1:1",
			"1-ше Макавеїв 1:1",
			"1-ше. книга Макавеїв 1:1",
			"1-ше. Макавеїв 1:1",
			"1-а книга Макавеїв 1:1",
			"1-а Макавеїв 1:1",
			"1-а. книга Макавеїв 1:1",
			"1-а. Макавеїв 1:1",
			"1-е книга Макавеїв 1:1",
			"1-е Макавеїв 1:1",
			"1-е. книга Макавеїв 1:1",
			"1-е. Макавеїв 1:1",
			"1 книга Макавеїв 1:1",
			"1 Макавеїв 1:1",
			"1. книга Макавеїв 1:1",
			"1. Макавеїв 1:1",
			"I книга Макавеїв 1:1",
			"I Макавеїв 1:1",
			"I. книга Макавеїв 1:1",
			"I. Макавеїв 1:1",
			"1 Мак 1:1",
			"1Macc 1:1",
			"1 Мк 1:1",
			"1 Маккавеїв 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (ukr)", () => {
		assert.equal(p.parse("Друга книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Друга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Друга. книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Друга. Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Друге книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Друге Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Друге. книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Друге. Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-ге книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-ге Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-ге. книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-ге. Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-а книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-а Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-а. книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-а. Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-е книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-е Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-е. книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2-е. Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. книга Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Макавеїв 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Мак 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Мк 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Маккавеїв 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (ukr)", () => {
		const samples = [
			"Друга книга Макавеїв 1:1",
			"Друга Макавеїв 1:1",
			"Друга. книга Макавеїв 1:1",
			"Друга. Макавеїв 1:1",
			"Друге книга Макавеїв 1:1",
			"Друге Макавеїв 1:1",
			"Друге. книга Макавеїв 1:1",
			"Друге. Макавеїв 1:1",
			"2-ге книга Макавеїв 1:1",
			"2-ге Макавеїв 1:1",
			"2-ге. книга Макавеїв 1:1",
			"2-ге. Макавеїв 1:1",
			"2-а книга Макавеїв 1:1",
			"2-а Макавеїв 1:1",
			"2-а. книга Макавеїв 1:1",
			"2-а. Макавеїв 1:1",
			"2-е книга Макавеїв 1:1",
			"2-е Макавеїв 1:1",
			"2-е. книга Макавеїв 1:1",
			"2-е. Макавеїв 1:1",
			"2 книга Макавеїв 1:1",
			"2 Макавеїв 1:1",
			"2. книга Макавеїв 1:1",
			"2. Макавеїв 1:1",
			"II книга Макавеїв 1:1",
			"II Макавеїв 1:1",
			"II. книга Макавеїв 1:1",
			"II. Макавеїв 1:1",
			"2 Мак 1:1",
			"2Macc 1:1",
			"2 Мк 1:1",
			"2 Маккавеїв 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (ukr)", () => {
		assert.equal(p.parse("Третя книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Третя Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Третя. книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Третя. Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Третє книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Третє Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Третє. книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Третє. Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-тє книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-тє Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-тє. книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-тє. Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-а книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-а Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-а. книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-а. Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-е книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-е Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-е. книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3-е. Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. книга Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Макавеїв 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Мак 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Мк 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Маккавеїв 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (ukr)", () => {
		const samples = [
			"Третя книга Макавеїв 1:1",
			"Третя Макавеїв 1:1",
			"Третя. книга Макавеїв 1:1",
			"Третя. Макавеїв 1:1",
			"Третє книга Макавеїв 1:1",
			"Третє Макавеїв 1:1",
			"Третє. книга Макавеїв 1:1",
			"Третє. Макавеїв 1:1",
			"3-тє книга Макавеїв 1:1",
			"3-тє Макавеїв 1:1",
			"3-тє. книга Макавеїв 1:1",
			"3-тє. Макавеїв 1:1",
			"3-а книга Макавеїв 1:1",
			"3-а Макавеїв 1:1",
			"3-а. книга Макавеїв 1:1",
			"3-а. Макавеїв 1:1",
			"3-е книга Макавеїв 1:1",
			"3-е Макавеїв 1:1",
			"3-е. книга Макавеїв 1:1",
			"3-е. Макавеїв 1:1",
			"3 книга Макавеїв 1:1",
			"3 Макавеїв 1:1",
			"3. книга Макавеїв 1:1",
			"3. Макавеїв 1:1",
			"III книга Макавеїв 1:1",
			"III Макавеїв 1:1",
			"III. книга Макавеїв 1:1",
			"III. Макавеїв 1:1",
			"3 Мак 1:1",
			"3Macc 1:1",
			"3 Мк 1:1",
			"3 Маккавеїв 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (ukr)", () => {
		assert.equal(p.parse("Четверта книга Макавеїв 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Четверта Макавеїв 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Четверта. книга Макавеїв 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Четверта. Макавеїв 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 книга Макавеїв 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Макавеїв 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. книга Макавеїв 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Макавеїв 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV книга Макавеїв 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Макавеїв 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. книга Макавеїв 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Макавеїв 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Мак 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Мк 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (ukr)", () => {
		const samples = [
			"Четверта книга Макавеїв 1:1",
			"Четверта Макавеїв 1:1",
			"Четверта. книга Макавеїв 1:1",
			"Четверта. Макавеїв 1:1",
			"4 книга Макавеїв 1:1",
			"4 Макавеїв 1:1",
			"4. книга Макавеїв 1:1",
			"4. Макавеїв 1:1",
			"IV книга Макавеїв 1:1",
			"IV Макавеїв 1:1",
			"IV. книга Макавеїв 1:1",
			"IV. Макавеїв 1:1",
			"4 Мак 1:1",
			"4Macc 1:1",
			"4 Мк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ukr)", () => {
		assert.equal(p.parse("Євангелія від св. Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Євангеліє від св. Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Євангелія від св Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Євангеліє від св Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Jevanhelije vid Marka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Євангелія від Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Євангеліє від Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Від Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марка 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марко 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мр 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Вiд Марка 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ukr)", () => {
		const samples = [
			"Євангелія від св. Марка 1:1",
			"Євангеліє від св. Марка 1:1",
			"Євангелія від св Марка 1:1",
			"Євангеліє від св Марка 1:1",
			"Jevanhelije vid Marka 1:1",
			"Євангелія від Марка 1:1",
			"Євангеліє від Марка 1:1",
			"Від Марка 1:1",
			"Марка 1:1",
			"Марко 1:1",
			"Mark 1:1",
			"Мк 1:1",
			"Мр 1:1",
			"Вiд Марка 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ukr)", () => {
		assert.equal(p.parse("Євангелія від св. Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Євангеліє від св. Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Євангелія від св Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Євангеліє від св Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Jevanhelije vid Luky 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Євангеліє від Лу ки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Євангелія від Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Євангеліє від Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Від Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Вiд Луки 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ukr)", () => {
		const samples = [
			"Євангелія від св. Луки 1:1",
			"Євангеліє від св. Луки 1:1",
			"Євангелія від св Луки 1:1",
			"Євангеліє від св Луки 1:1",
			"Jevanhelije vid Luky 1:1",
			"Євангеліє від Лу ки 1:1",
			"Євангелія від Луки 1:1",
			"Євангеліє від Луки 1:1",
			"Від Луки 1:1",
			"Luke 1:1",
			"Лука 1:1",
			"Луки 1:1",
			"Лк 1:1",
			"Вiд Луки 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ukr)", () => {
		assert.equal(p.parse("Перша соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша. соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша. соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша. послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша. Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша. Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша. Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша. Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше. соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше. соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше. послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше. Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше. Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше. Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше. Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше. соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше. соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше. послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше. Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше. Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше. Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше. Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а. соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а. соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а. послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а. Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а. Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а. Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а. Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е. соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е. соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е. послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е. Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е. Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е. Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е. Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. соборне послання св. апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. соборне послання св апостола Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. послання апостола Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Послання Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Послання Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Йоаново 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Іоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Perše poslannja apostola Ivana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ів 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша. Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перша. Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше. Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Перше. Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше. Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-ше. Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а. Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-а. Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е. Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е. Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Івана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Іоана 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-е Iвана 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ukr)", () => {
		const samples = [
			"Перша соборне послання св. апостола Іоанна 1:1",
			"Перша соборне послання св апостола Іоанна 1:1",
			"Перша послання апостола Івана 1:1",
			"Перша Послання Івана 1:1",
			"Перша Послання Іоана 1:1",
			"Перша Йоаново 1:1",
			"Перша Іоанна 1:1",
			"Перша. соборне послання св. апостола Іоанна 1:1",
			"Перша. соборне послання св апостола Іоанна 1:1",
			"Перша. послання апостола Івана 1:1",
			"Перша. Послання Івана 1:1",
			"Перша. Послання Іоана 1:1",
			"Перша. Йоаново 1:1",
			"Перша. Іоанна 1:1",
			"Перше соборне послання св. апостола Іоанна 1:1",
			"Перше соборне послання св апостола Іоанна 1:1",
			"Перше послання апостола Івана 1:1",
			"Перше Послання Івана 1:1",
			"Перше Послання Іоана 1:1",
			"Перше Йоаново 1:1",
			"Перше Іоанна 1:1",
			"Перше. соборне послання св. апостола Іоанна 1:1",
			"Перше. соборне послання св апостола Іоанна 1:1",
			"Перше. послання апостола Івана 1:1",
			"Перше. Послання Івана 1:1",
			"Перше. Послання Іоана 1:1",
			"Перше. Йоаново 1:1",
			"Перше. Іоанна 1:1",
			"1-ше соборне послання св. апостола Іоанна 1:1",
			"1-ше соборне послання св апостола Іоанна 1:1",
			"1-ше послання апостола Івана 1:1",
			"1-ше Послання Івана 1:1",
			"1-ше Послання Іоана 1:1",
			"1-ше Йоаново 1:1",
			"1-ше Іоанна 1:1",
			"1-ше. соборне послання св. апостола Іоанна 1:1",
			"1-ше. соборне послання св апостола Іоанна 1:1",
			"1-ше. послання апостола Івана 1:1",
			"1-ше. Послання Івана 1:1",
			"1-ше. Послання Іоана 1:1",
			"1-ше. Йоаново 1:1",
			"1-ше. Іоанна 1:1",
			"1-а соборне послання св. апостола Іоанна 1:1",
			"1-а соборне послання св апостола Іоанна 1:1",
			"1-а послання апостола Івана 1:1",
			"1-а Послання Івана 1:1",
			"1-а Послання Іоана 1:1",
			"1-а Йоаново 1:1",
			"1-а Іоанна 1:1",
			"1-а. соборне послання св. апостола Іоанна 1:1",
			"1-а. соборне послання св апостола Іоанна 1:1",
			"1-а. послання апостола Івана 1:1",
			"1-а. Послання Івана 1:1",
			"1-а. Послання Іоана 1:1",
			"1-а. Йоаново 1:1",
			"1-а. Іоанна 1:1",
			"1-е соборне послання св. апостола Іоанна 1:1",
			"1-е соборне послання св апостола Іоанна 1:1",
			"1-е послання апостола Івана 1:1",
			"1-е Послання Івана 1:1",
			"1-е Послання Іоана 1:1",
			"1-е Йоаново 1:1",
			"1-е Іоанна 1:1",
			"1-е. соборне послання св. апостола Іоанна 1:1",
			"1-е. соборне послання св апостола Іоанна 1:1",
			"1-е. послання апостола Івана 1:1",
			"1-е. Послання Івана 1:1",
			"1-е. Послання Іоана 1:1",
			"1-е. Йоаново 1:1",
			"1-е. Іоанна 1:1",
			"1 соборне послання св. апостола Іоанна 1:1",
			"1 соборне послання св апостола Іоанна 1:1",
			"1 послання апостола Івана 1:1",
			"1 Послання Івана 1:1",
			"1 Послання Іоана 1:1",
			"1 Йоаново 1:1",
			"1 Іоанна 1:1",
			"1. соборне послання св. апостола Іоанна 1:1",
			"1. соборне послання св апостола Іоанна 1:1",
			"1. послання апостола Івана 1:1",
			"1. Послання Івана 1:1",
			"1. Послання Іоана 1:1",
			"1. Йоаново 1:1",
			"1. Іоанна 1:1",
			"I соборне послання св. апостола Іоанна 1:1",
			"I соборне послання св апостола Іоанна 1:1",
			"I послання апостола Івана 1:1",
			"I Послання Івана 1:1",
			"I Послання Іоана 1:1",
			"I Йоаново 1:1",
			"I Іоанна 1:1",
			"I. соборне послання св. апостола Іоанна 1:1",
			"I. соборне послання св апостола Іоанна 1:1",
			"I. послання апостола Івана 1:1",
			"I. Послання Івана 1:1",
			"I. Послання Іоана 1:1",
			"I. Йоаново 1:1",
			"I. Іоанна 1:1",
			"Perše poslannja apostola Ivana 1:1",
			"1 Івана 1:1",
			"1John 1:1",
			"1 Ів 1:1",
			"Перша Івана 1:1",
			"Перша Іоана 1:1",
			"Перша. Івана 1:1",
			"Перша. Іоана 1:1",
			"Перше Івана 1:1",
			"Перше Іоана 1:1",
			"Перше. Івана 1:1",
			"Перше. Іоана 1:1",
			"1-ше Івана 1:1",
			"1-ше Іоана 1:1",
			"1-ше. Івана 1:1",
			"1-ше. Іоана 1:1",
			"1-а Івана 1:1",
			"1-а Іоана 1:1",
			"1-а. Івана 1:1",
			"1-а. Іоана 1:1",
			"1-е Івана 1:1",
			"1-е Іоана 1:1",
			"1-е. Івана 1:1",
			"1-е. Іоана 1:1",
			"1 Іоана 1:1",
			"1. Івана 1:1",
			"1. Іоана 1:1",
			"I Івана 1:1",
			"I Іоана 1:1",
			"I. Івана 1:1",
			"I. Іоана 1:1",
			"1-е Iвана 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ukr)", () => {
		assert.equal(p.parse("Друга соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга. соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга. соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга. послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга. Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга. Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга. Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга. Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге. соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге. соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге. послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге. Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге. Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге. Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге. Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге. соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге. соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге. послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге. Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге. Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге. Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге. Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а. соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а. соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а. послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а. Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а. Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а. Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а. Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е. соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е. соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е. послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е. Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е. Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е. Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е. Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. соборне послання св. апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. соборне послання св апостола Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. послання апостола Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Послання Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Послання Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Йоаново 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Іоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhe poslannja apostola Ivana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ів 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга. Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга. Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге. Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друге. Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге. Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-ге. Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а. Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-а. Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е. Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е. Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Івана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Іоана 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-е Iвана 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ukr)", () => {
		const samples = [
			"Друга соборне послання св. апостола Іоанна 1:1",
			"Друга соборне послання св апостола Іоанна 1:1",
			"Друга послання апостола Івана 1:1",
			"Друга Послання Івана 1:1",
			"Друга Послання Іоана 1:1",
			"Друга Йоаново 1:1",
			"Друга Іоанна 1:1",
			"Друга. соборне послання св. апостола Іоанна 1:1",
			"Друга. соборне послання св апостола Іоанна 1:1",
			"Друга. послання апостола Івана 1:1",
			"Друга. Послання Івана 1:1",
			"Друга. Послання Іоана 1:1",
			"Друга. Йоаново 1:1",
			"Друга. Іоанна 1:1",
			"Друге соборне послання св. апостола Іоанна 1:1",
			"Друге соборне послання св апостола Іоанна 1:1",
			"Друге послання апостола Івана 1:1",
			"Друге Послання Івана 1:1",
			"Друге Послання Іоана 1:1",
			"Друге Йоаново 1:1",
			"Друге Іоанна 1:1",
			"Друге. соборне послання св. апостола Іоанна 1:1",
			"Друге. соборне послання св апостола Іоанна 1:1",
			"Друге. послання апостола Івана 1:1",
			"Друге. Послання Івана 1:1",
			"Друге. Послання Іоана 1:1",
			"Друге. Йоаново 1:1",
			"Друге. Іоанна 1:1",
			"2-ге соборне послання св. апостола Іоанна 1:1",
			"2-ге соборне послання св апостола Іоанна 1:1",
			"2-ге послання апостола Івана 1:1",
			"2-ге Послання Івана 1:1",
			"2-ге Послання Іоана 1:1",
			"2-ге Йоаново 1:1",
			"2-ге Іоанна 1:1",
			"2-ге. соборне послання св. апостола Іоанна 1:1",
			"2-ге. соборне послання св апостола Іоанна 1:1",
			"2-ге. послання апостола Івана 1:1",
			"2-ге. Послання Івана 1:1",
			"2-ге. Послання Іоана 1:1",
			"2-ге. Йоаново 1:1",
			"2-ге. Іоанна 1:1",
			"2-а соборне послання св. апостола Іоанна 1:1",
			"2-а соборне послання св апостола Іоанна 1:1",
			"2-а послання апостола Івана 1:1",
			"2-а Послання Івана 1:1",
			"2-а Послання Іоана 1:1",
			"2-а Йоаново 1:1",
			"2-а Іоанна 1:1",
			"2-а. соборне послання св. апостола Іоанна 1:1",
			"2-а. соборне послання св апостола Іоанна 1:1",
			"2-а. послання апостола Івана 1:1",
			"2-а. Послання Івана 1:1",
			"2-а. Послання Іоана 1:1",
			"2-а. Йоаново 1:1",
			"2-а. Іоанна 1:1",
			"2-е соборне послання св. апостола Іоанна 1:1",
			"2-е соборне послання св апостола Іоанна 1:1",
			"2-е послання апостола Івана 1:1",
			"2-е Послання Івана 1:1",
			"2-е Послання Іоана 1:1",
			"2-е Йоаново 1:1",
			"2-е Іоанна 1:1",
			"2-е. соборне послання св. апостола Іоанна 1:1",
			"2-е. соборне послання св апостола Іоанна 1:1",
			"2-е. послання апостола Івана 1:1",
			"2-е. Послання Івана 1:1",
			"2-е. Послання Іоана 1:1",
			"2-е. Йоаново 1:1",
			"2-е. Іоанна 1:1",
			"2 соборне послання св. апостола Іоанна 1:1",
			"2 соборне послання св апостола Іоанна 1:1",
			"2 послання апостола Івана 1:1",
			"2 Послання Івана 1:1",
			"2 Послання Іоана 1:1",
			"2 Йоаново 1:1",
			"2 Іоанна 1:1",
			"2. соборне послання св. апостола Іоанна 1:1",
			"2. соборне послання св апостола Іоанна 1:1",
			"2. послання апостола Івана 1:1",
			"2. Послання Івана 1:1",
			"2. Послання Іоана 1:1",
			"2. Йоаново 1:1",
			"2. Іоанна 1:1",
			"II соборне послання св. апостола Іоанна 1:1",
			"II соборне послання св апостола Іоанна 1:1",
			"II послання апостола Івана 1:1",
			"II Послання Івана 1:1",
			"II Послання Іоана 1:1",
			"II Йоаново 1:1",
			"II Іоанна 1:1",
			"II. соборне послання св. апостола Іоанна 1:1",
			"II. соборне послання св апостола Іоанна 1:1",
			"II. послання апостола Івана 1:1",
			"II. Послання Івана 1:1",
			"II. Послання Іоана 1:1",
			"II. Йоаново 1:1",
			"II. Іоанна 1:1",
			"Druhe poslannja apostola Ivana 1:1",
			"2 Івана 1:1",
			"2John 1:1",
			"2 Ів 1:1",
			"Друга Івана 1:1",
			"Друга Іоана 1:1",
			"Друга. Івана 1:1",
			"Друга. Іоана 1:1",
			"Друге Івана 1:1",
			"Друге Іоана 1:1",
			"Друге. Івана 1:1",
			"Друге. Іоана 1:1",
			"2-ге Івана 1:1",
			"2-ге Іоана 1:1",
			"2-ге. Івана 1:1",
			"2-ге. Іоана 1:1",
			"2-а Івана 1:1",
			"2-а Іоана 1:1",
			"2-а. Івана 1:1",
			"2-а. Іоана 1:1",
			"2-е Івана 1:1",
			"2-е Іоана 1:1",
			"2-е. Івана 1:1",
			"2-е. Іоана 1:1",
			"2 Іоана 1:1",
			"2. Івана 1:1",
			"2. Іоана 1:1",
			"II Івана 1:1",
			"II Іоана 1:1",
			"II. Івана 1:1",
			"II. Іоана 1:1",
			"2-е Iвана 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ukr)", () => {
		assert.equal(p.parse("Третя соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя. соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя. соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя. послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя. Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя. Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя. Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя. Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє. соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє. соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє. послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє. Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє. Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє. Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє. Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє. соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє. соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє. послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє. Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє. Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє. Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє. Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а. соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а. соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а. послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а. Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а. Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а. Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а. Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е. соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е. соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е. послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е. Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е. Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е. Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е. Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. соборне послання св. апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. соборне послання св апостола Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. послання апостола Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Послання Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Послання Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Йоаново 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Іоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tretje poslannja apostola Ivana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ів 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя. Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третя. Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє. Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Третє. Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє. Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-тє. Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а. Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-а. Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е. Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е. Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Івана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Іоана 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-е Iвана 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ukr)", () => {
		const samples = [
			"Третя соборне послання св. апостола Іоанна 1:1",
			"Третя соборне послання св апостола Іоанна 1:1",
			"Третя послання апостола Івана 1:1",
			"Третя Послання Івана 1:1",
			"Третя Послання Іоана 1:1",
			"Третя Йоаново 1:1",
			"Третя Іоанна 1:1",
			"Третя. соборне послання св. апостола Іоанна 1:1",
			"Третя. соборне послання св апостола Іоанна 1:1",
			"Третя. послання апостола Івана 1:1",
			"Третя. Послання Івана 1:1",
			"Третя. Послання Іоана 1:1",
			"Третя. Йоаново 1:1",
			"Третя. Іоанна 1:1",
			"Третє соборне послання св. апостола Іоанна 1:1",
			"Третє соборне послання св апостола Іоанна 1:1",
			"Третє послання апостола Івана 1:1",
			"Третє Послання Івана 1:1",
			"Третє Послання Іоана 1:1",
			"Третє Йоаново 1:1",
			"Третє Іоанна 1:1",
			"Третє. соборне послання св. апостола Іоанна 1:1",
			"Третє. соборне послання св апостола Іоанна 1:1",
			"Третє. послання апостола Івана 1:1",
			"Третє. Послання Івана 1:1",
			"Третє. Послання Іоана 1:1",
			"Третє. Йоаново 1:1",
			"Третє. Іоанна 1:1",
			"3-тє соборне послання св. апостола Іоанна 1:1",
			"3-тє соборне послання св апостола Іоанна 1:1",
			"3-тє послання апостола Івана 1:1",
			"3-тє Послання Івана 1:1",
			"3-тє Послання Іоана 1:1",
			"3-тє Йоаново 1:1",
			"3-тє Іоанна 1:1",
			"3-тє. соборне послання св. апостола Іоанна 1:1",
			"3-тє. соборне послання св апостола Іоанна 1:1",
			"3-тє. послання апостола Івана 1:1",
			"3-тє. Послання Івана 1:1",
			"3-тє. Послання Іоана 1:1",
			"3-тє. Йоаново 1:1",
			"3-тє. Іоанна 1:1",
			"3-а соборне послання св. апостола Іоанна 1:1",
			"3-а соборне послання св апостола Іоанна 1:1",
			"3-а послання апостола Івана 1:1",
			"3-а Послання Івана 1:1",
			"3-а Послання Іоана 1:1",
			"3-а Йоаново 1:1",
			"3-а Іоанна 1:1",
			"3-а. соборне послання св. апостола Іоанна 1:1",
			"3-а. соборне послання св апостола Іоанна 1:1",
			"3-а. послання апостола Івана 1:1",
			"3-а. Послання Івана 1:1",
			"3-а. Послання Іоана 1:1",
			"3-а. Йоаново 1:1",
			"3-а. Іоанна 1:1",
			"3-е соборне послання св. апостола Іоанна 1:1",
			"3-е соборне послання св апостола Іоанна 1:1",
			"3-е послання апостола Івана 1:1",
			"3-е Послання Івана 1:1",
			"3-е Послання Іоана 1:1",
			"3-е Йоаново 1:1",
			"3-е Іоанна 1:1",
			"3-е. соборне послання св. апостола Іоанна 1:1",
			"3-е. соборне послання св апостола Іоанна 1:1",
			"3-е. послання апостола Івана 1:1",
			"3-е. Послання Івана 1:1",
			"3-е. Послання Іоана 1:1",
			"3-е. Йоаново 1:1",
			"3-е. Іоанна 1:1",
			"3 соборне послання св. апостола Іоанна 1:1",
			"3 соборне послання св апостола Іоанна 1:1",
			"3 послання апостола Івана 1:1",
			"3 Послання Івана 1:1",
			"3 Послання Іоана 1:1",
			"3 Йоаново 1:1",
			"3 Іоанна 1:1",
			"3. соборне послання св. апостола Іоанна 1:1",
			"3. соборне послання св апостола Іоанна 1:1",
			"3. послання апостола Івана 1:1",
			"3. Послання Івана 1:1",
			"3. Послання Іоана 1:1",
			"3. Йоаново 1:1",
			"3. Іоанна 1:1",
			"III соборне послання св. апостола Іоанна 1:1",
			"III соборне послання св апостола Іоанна 1:1",
			"III послання апостола Івана 1:1",
			"III Послання Івана 1:1",
			"III Послання Іоана 1:1",
			"III Йоаново 1:1",
			"III Іоанна 1:1",
			"III. соборне послання св. апостола Іоанна 1:1",
			"III. соборне послання св апостола Іоанна 1:1",
			"III. послання апостола Івана 1:1",
			"III. Послання Івана 1:1",
			"III. Послання Іоана 1:1",
			"III. Йоаново 1:1",
			"III. Іоанна 1:1",
			"Tretje poslannja apostola Ivana 1:1",
			"3 Івана 1:1",
			"3John 1:1",
			"3 Ів 1:1",
			"Третя Івана 1:1",
			"Третя Іоана 1:1",
			"Третя. Івана 1:1",
			"Третя. Іоана 1:1",
			"Третє Івана 1:1",
			"Третє Іоана 1:1",
			"Третє. Івана 1:1",
			"Третє. Іоана 1:1",
			"3-тє Івана 1:1",
			"3-тє Іоана 1:1",
			"3-тє. Івана 1:1",
			"3-тє. Іоана 1:1",
			"3-а Івана 1:1",
			"3-а Іоана 1:1",
			"3-а. Івана 1:1",
			"3-а. Іоана 1:1",
			"3-е Івана 1:1",
			"3-е Іоана 1:1",
			"3-е. Івана 1:1",
			"3-е. Іоана 1:1",
			"3 Іоана 1:1",
			"3. Івана 1:1",
			"3. Іоана 1:1",
			"III Івана 1:1",
			"III Іоана 1:1",
			"III. Івана 1:1",
			"III. Іоана 1:1",
			"3-е Iвана 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ukr)", () => {
		assert.equal(p.parse("Dijannja svjatyȟ apostoliv 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Діяння Святих Апостолів 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Дії святих апостолів 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Дії Апостолів 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Діяння 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Діян 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Дії 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Дiї 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Діяння Апостолів 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ukr)", () => {
		const samples = [
			"Dijannja svjatyȟ apostoliv 1:1",
			"Діяння Святих Апостолів 1:1",
			"Дії святих апостолів 1:1",
			"Дії Апостолів 1:1",
			"Діяння 1:1",
			"Acts 1:1",
			"Діян 1:1",
			"Дії 1:1",
			"Дiї 1:1",
			"Діяння Апостолів 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ukr)", () => {
		assert.equal(p.parse("Послання св. апостола Павла до римлян 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Послання св апостола Павла до римлян 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Poslannja apostola Pavla do rymljan 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Послання апостола Павла до римлян 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Послання до римлян 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("До римлян 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Римляни 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Римлян 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ukr)", () => {
		const samples = [
			"Послання св. апостола Павла до римлян 1:1",
			"Послання св апостола Павла до римлян 1:1",
			"Poslannja apostola Pavla do rymljan 1:1",
			"Послання апостола Павла до римлян 1:1",
			"Послання до римлян 1:1",
			"До римлян 1:1",
			"Римляни 1:1",
			"Римлян 1:1",
			"Rom 1:1",
			"Рим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ukr)", () => {
		assert.equal(p.parse("Перша послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перша Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перша до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перша Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перша Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перша коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перша. послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перша. Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перша. до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перша. Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перша. Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перша. коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перше послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перше Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перше до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перше Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перше Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перше коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перше. послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перше. Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перше. до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перше. Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перше. Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Перше. коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-ше послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-ше Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-ше до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-ше Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-ше Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-ше коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-ше. послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-ше. Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-ше. до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-ше. Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-ше. Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-ше. коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-а послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-а Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-а до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-а Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-а Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-а коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-а. послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-а. Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-а. до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-а. Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-а. Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-а. коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е. послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е. Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е. до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е. Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е. Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-е. коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. послання апостола Павла до коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Послання до Коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. до коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Коринтяни 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Коринфян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. коринтян 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Perše poslannja apostola Pavla do korynfjan 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ukr)", () => {
		const samples = [
			"Перша послання апостола Павла до коринфян 1:1",
			"Перша Послання до Коринтян 1:1",
			"Перша до коринтян 1:1",
			"Перша Коринтяни 1:1",
			"Перша Коринфян 1:1",
			"Перша коринтян 1:1",
			"Перша. послання апостола Павла до коринфян 1:1",
			"Перша. Послання до Коринтян 1:1",
			"Перша. до коринтян 1:1",
			"Перша. Коринтяни 1:1",
			"Перша. Коринфян 1:1",
			"Перша. коринтян 1:1",
			"Перше послання апостола Павла до коринфян 1:1",
			"Перше Послання до Коринтян 1:1",
			"Перше до коринтян 1:1",
			"Перше Коринтяни 1:1",
			"Перше Коринфян 1:1",
			"Перше коринтян 1:1",
			"Перше. послання апостола Павла до коринфян 1:1",
			"Перше. Послання до Коринтян 1:1",
			"Перше. до коринтян 1:1",
			"Перше. Коринтяни 1:1",
			"Перше. Коринфян 1:1",
			"Перше. коринтян 1:1",
			"1-ше послання апостола Павла до коринфян 1:1",
			"1-ше Послання до Коринтян 1:1",
			"1-ше до коринтян 1:1",
			"1-ше Коринтяни 1:1",
			"1-ше Коринфян 1:1",
			"1-ше коринтян 1:1",
			"1-ше. послання апостола Павла до коринфян 1:1",
			"1-ше. Послання до Коринтян 1:1",
			"1-ше. до коринтян 1:1",
			"1-ше. Коринтяни 1:1",
			"1-ше. Коринфян 1:1",
			"1-ше. коринтян 1:1",
			"1-а послання апостола Павла до коринфян 1:1",
			"1-а Послання до Коринтян 1:1",
			"1-а до коринтян 1:1",
			"1-а Коринтяни 1:1",
			"1-а Коринфян 1:1",
			"1-а коринтян 1:1",
			"1-а. послання апостола Павла до коринфян 1:1",
			"1-а. Послання до Коринтян 1:1",
			"1-а. до коринтян 1:1",
			"1-а. Коринтяни 1:1",
			"1-а. Коринфян 1:1",
			"1-а. коринтян 1:1",
			"1-е послання апостола Павла до коринфян 1:1",
			"1-е Послання до Коринтян 1:1",
			"1-е до коринтян 1:1",
			"1-е Коринтяни 1:1",
			"1-е Коринфян 1:1",
			"1-е коринтян 1:1",
			"1-е. послання апостола Павла до коринфян 1:1",
			"1-е. Послання до Коринтян 1:1",
			"1-е. до коринтян 1:1",
			"1-е. Коринтяни 1:1",
			"1-е. Коринфян 1:1",
			"1-е. коринтян 1:1",
			"1 послання апостола Павла до коринфян 1:1",
			"1 Послання до Коринтян 1:1",
			"1 до коринтян 1:1",
			"1 Коринтяни 1:1",
			"1 Коринфян 1:1",
			"1 коринтян 1:1",
			"1. послання апостола Павла до коринфян 1:1",
			"1. Послання до Коринтян 1:1",
			"1. до коринтян 1:1",
			"1. Коринтяни 1:1",
			"1. Коринфян 1:1",
			"1. коринтян 1:1",
			"I послання апостола Павла до коринфян 1:1",
			"I Послання до Коринтян 1:1",
			"I до коринтян 1:1",
			"I Коринтяни 1:1",
			"I Коринфян 1:1",
			"I коринтян 1:1",
			"I. послання апостола Павла до коринфян 1:1",
			"I. Послання до Коринтян 1:1",
			"I. до коринтян 1:1",
			"I. Коринтяни 1:1",
			"I. Коринфян 1:1",
			"I. коринтян 1:1",
			"Perše poslannja apostola Pavla do korynfjan 1:1",
			"1 Кор 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ukr)", () => {
		assert.equal(p.parse("Друга послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга. послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга. Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга. до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга. Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга. Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга. коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друге послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друге Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друге до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друге Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друге Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друге коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друге. послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друге. Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друге. до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друге. Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друге. Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друге. коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-ге послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-ге Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-ге до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-ге Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-ге Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-ге коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-ге. послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-ге. Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-ге. до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-ге. Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-ге. Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-ге. коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-а послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-а Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-а до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-а Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-а Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-а коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-а. послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-а. Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-а. до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-а. Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-а. Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-а. коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е. послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е. Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е. до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е. Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е. Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-е. коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. послання апостола Павла до коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Послання до Коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. до коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Коринтяни 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Коринфян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. коринтян 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhe poslannja apostola Pavla do korynfjan 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ukr)", () => {
		const samples = [
			"Друга послання апостола Павла до коринфян 1:1",
			"Друга Послання до Коринтян 1:1",
			"Друга до коринтян 1:1",
			"Друга Коринтяни 1:1",
			"Друга Коринфян 1:1",
			"Друга коринтян 1:1",
			"Друга. послання апостола Павла до коринфян 1:1",
			"Друга. Послання до Коринтян 1:1",
			"Друга. до коринтян 1:1",
			"Друга. Коринтяни 1:1",
			"Друга. Коринфян 1:1",
			"Друга. коринтян 1:1",
			"Друге послання апостола Павла до коринфян 1:1",
			"Друге Послання до Коринтян 1:1",
			"Друге до коринтян 1:1",
			"Друге Коринтяни 1:1",
			"Друге Коринфян 1:1",
			"Друге коринтян 1:1",
			"Друге. послання апостола Павла до коринфян 1:1",
			"Друге. Послання до Коринтян 1:1",
			"Друге. до коринтян 1:1",
			"Друге. Коринтяни 1:1",
			"Друге. Коринфян 1:1",
			"Друге. коринтян 1:1",
			"2-ге послання апостола Павла до коринфян 1:1",
			"2-ге Послання до Коринтян 1:1",
			"2-ге до коринтян 1:1",
			"2-ге Коринтяни 1:1",
			"2-ге Коринфян 1:1",
			"2-ге коринтян 1:1",
			"2-ге. послання апостола Павла до коринфян 1:1",
			"2-ге. Послання до Коринтян 1:1",
			"2-ге. до коринтян 1:1",
			"2-ге. Коринтяни 1:1",
			"2-ге. Коринфян 1:1",
			"2-ге. коринтян 1:1",
			"2-а послання апостола Павла до коринфян 1:1",
			"2-а Послання до Коринтян 1:1",
			"2-а до коринтян 1:1",
			"2-а Коринтяни 1:1",
			"2-а Коринфян 1:1",
			"2-а коринтян 1:1",
			"2-а. послання апостола Павла до коринфян 1:1",
			"2-а. Послання до Коринтян 1:1",
			"2-а. до коринтян 1:1",
			"2-а. Коринтяни 1:1",
			"2-а. Коринфян 1:1",
			"2-а. коринтян 1:1",
			"2-е послання апостола Павла до коринфян 1:1",
			"2-е Послання до Коринтян 1:1",
			"2-е до коринтян 1:1",
			"2-е Коринтяни 1:1",
			"2-е Коринфян 1:1",
			"2-е коринтян 1:1",
			"2-е. послання апостола Павла до коринфян 1:1",
			"2-е. Послання до Коринтян 1:1",
			"2-е. до коринтян 1:1",
			"2-е. Коринтяни 1:1",
			"2-е. Коринфян 1:1",
			"2-е. коринтян 1:1",
			"2 послання апостола Павла до коринфян 1:1",
			"2 Послання до Коринтян 1:1",
			"2 до коринтян 1:1",
			"2 Коринтяни 1:1",
			"2 Коринфян 1:1",
			"2 коринтян 1:1",
			"2. послання апостола Павла до коринфян 1:1",
			"2. Послання до Коринтян 1:1",
			"2. до коринтян 1:1",
			"2. Коринтяни 1:1",
			"2. Коринфян 1:1",
			"2. коринтян 1:1",
			"II послання апостола Павла до коринфян 1:1",
			"II Послання до Коринтян 1:1",
			"II до коринтян 1:1",
			"II Коринтяни 1:1",
			"II Коринфян 1:1",
			"II коринтян 1:1",
			"II. послання апостола Павла до коринфян 1:1",
			"II. Послання до Коринтян 1:1",
			"II. до коринтян 1:1",
			"II. Коринтяни 1:1",
			"II. Коринфян 1:1",
			"II. коринтян 1:1",
			"Druhe poslannja apostola Pavla do korynfjan 1:1",
			"2 Кор 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ukr)", () => {
		assert.equal(p.parse("Послання св. апостола Павла до галатів 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Послання св апостола Павла до галатів 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Poslannja apostola Pavla do halativ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Послання апостола Павла до галатів 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("По слання до Галатів 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Послання до галатів 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("До галатів 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галатяни 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галатів 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("До галатiв 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ukr)", () => {
		const samples = [
			"Послання св. апостола Павла до галатів 1:1",
			"Послання св апостола Павла до галатів 1:1",
			"Poslannja apostola Pavla do halativ 1:1",
			"Послання апостола Павла до галатів 1:1",
			"По слання до Галатів 1:1",
			"Послання до галатів 1:1",
			"До галатів 1:1",
			"Галатяни 1:1",
			"Галатів 1:1",
			"Gal 1:1",
			"Гал 1:1",
			"До галатiв 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ukr)", () => {
		assert.equal(p.parse("Послання св. апостола Павла до ефесян 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Послання св апостола Павла до ефесян 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Poslannja apostola Pavla do efesjan 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Послання апостола Павла до ефесян 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("По слан ня до Єфесян 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Послання до ефесян 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("До ефесян 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ефесяни 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ефесян 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Єф 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Еф 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ukr)", () => {
		const samples = [
			"Послання св. апостола Павла до ефесян 1:1",
			"Послання св апостола Павла до ефесян 1:1",
			"Poslannja apostola Pavla do efesjan 1:1",
			"Послання апостола Павла до ефесян 1:1",
			"По слан ня до Єфесян 1:1",
			"Послання до ефесян 1:1",
			"До ефесян 1:1",
			"Ефесяни 1:1",
			"Ефесян 1:1",
			"Eph 1:1",
			"Єф 1:1",
			"Еф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ukr)", () => {
		assert.equal(p.parse("Послання св. апостола Павла до филип'ян 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Послання св апостола Павла до филип'ян 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Poslannja apostola Pavla do fylyp'jan 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Послання апостола Павла до филип'ян 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Послання до Филипійців 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Послання до Філіп'ян 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Послання до филип'ян 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("До филип'ян 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филип'яни 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филип'ян 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филипяни 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Фил 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филипʼян 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ukr)", () => {
		const samples = [
			"Послання св. апостола Павла до филип'ян 1:1",
			"Послання св апостола Павла до филип'ян 1:1",
			"Poslannja apostola Pavla do fylyp'jan 1:1",
			"Послання апостола Павла до филип'ян 1:1",
			"Послання до Филипійців 1:1",
			"Послання до Філіп'ян 1:1",
			"Послання до филип'ян 1:1",
			"До филип'ян 1:1",
			"Филип'яни 1:1",
			"Филип'ян 1:1",
			"Филипяни 1:1",
			"Phil 1:1",
			"Фил 1:1",
			"Флп 1:1",
			"Филипʼян 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ukr)", () => {
		assert.equal(p.parse("До Колосян 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Послання св. апостола Павла до колосян 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Послання св апостола Павла до колосян 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Poslannja apostola Pavla do kolosjan 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Послання апостола Павла до колосян 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Послання до Колосян 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("До колоссян 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колоссян 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колосяни 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колосян 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ukr)", () => {
		const samples = [
			"До Колосян 1:1",
			"Послання св. апостола Павла до колосян 1:1",
			"Послання св апостола Павла до колосян 1:1",
			"Poslannja apostola Pavla do kolosjan 1:1",
			"Послання апостола Павла до колосян 1:1",
			"Послання до Колосян 1:1",
			"До колоссян 1:1",
			"Колоссян 1:1",
			"Колосяни 1:1",
			"Колосян 1:1",
			"Col 1:1",
			"Кол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ukr)", () => {
		assert.equal(p.parse("Перша послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша. послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша. послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша. послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша. послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша. послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша. послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша. фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша. до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша. Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перша. Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше. послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше. послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше. послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше. послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше. послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше. послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше. фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше. до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше. Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Перше. Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше. послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше. послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше. послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше. послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше. послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше. послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше. фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше. до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше. Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-ше. Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а. послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а. послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а. послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а. послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а. послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а. послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а. фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а. до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а. Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-а. Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е. послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е. послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е. послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е. послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е. послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е. послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е. фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е. до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е. Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-е. Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. послання св. апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. послання св апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. послання апостола Павла до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. послання до фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. послання до салонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. послання до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. фессалонікійців 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. до солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Солуньці 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Солунян 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Perše poslannja apostola Pavla do solunjan 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Солунян 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ukr)", () => {
		const samples = [
			"Перша послання св. апостола Павла до солунян 1:1",
			"Перша послання св апостола Павла до солунян 1:1",
			"Перша послання апостола Павла до солунян 1:1",
			"Перша послання до фессалонікійців 1:1",
			"Перша послання до салонікійців 1:1",
			"Перша послання до солунян 1:1",
			"Перша фессалонікійців 1:1",
			"Перша до солунян 1:1",
			"Перша Солуньці 1:1",
			"Перша Солунян 1:1",
			"Перша. послання св. апостола Павла до солунян 1:1",
			"Перша. послання св апостола Павла до солунян 1:1",
			"Перша. послання апостола Павла до солунян 1:1",
			"Перша. послання до фессалонікійців 1:1",
			"Перша. послання до салонікійців 1:1",
			"Перша. послання до солунян 1:1",
			"Перша. фессалонікійців 1:1",
			"Перша. до солунян 1:1",
			"Перша. Солуньці 1:1",
			"Перша. Солунян 1:1",
			"Перше послання св. апостола Павла до солунян 1:1",
			"Перше послання св апостола Павла до солунян 1:1",
			"Перше послання апостола Павла до солунян 1:1",
			"Перше послання до фессалонікійців 1:1",
			"Перше послання до салонікійців 1:1",
			"Перше послання до солунян 1:1",
			"Перше фессалонікійців 1:1",
			"Перше до солунян 1:1",
			"Перше Солуньці 1:1",
			"Перше Солунян 1:1",
			"Перше. послання св. апостола Павла до солунян 1:1",
			"Перше. послання св апостола Павла до солунян 1:1",
			"Перше. послання апостола Павла до солунян 1:1",
			"Перше. послання до фессалонікійців 1:1",
			"Перше. послання до салонікійців 1:1",
			"Перше. послання до солунян 1:1",
			"Перше. фессалонікійців 1:1",
			"Перше. до солунян 1:1",
			"Перше. Солуньці 1:1",
			"Перше. Солунян 1:1",
			"1-ше послання св. апостола Павла до солунян 1:1",
			"1-ше послання св апостола Павла до солунян 1:1",
			"1-ше послання апостола Павла до солунян 1:1",
			"1-ше послання до фессалонікійців 1:1",
			"1-ше послання до салонікійців 1:1",
			"1-ше послання до солунян 1:1",
			"1-ше фессалонікійців 1:1",
			"1-ше до солунян 1:1",
			"1-ше Солуньці 1:1",
			"1-ше Солунян 1:1",
			"1-ше. послання св. апостола Павла до солунян 1:1",
			"1-ше. послання св апостола Павла до солунян 1:1",
			"1-ше. послання апостола Павла до солунян 1:1",
			"1-ше. послання до фессалонікійців 1:1",
			"1-ше. послання до салонікійців 1:1",
			"1-ше. послання до солунян 1:1",
			"1-ше. фессалонікійців 1:1",
			"1-ше. до солунян 1:1",
			"1-ше. Солуньці 1:1",
			"1-ше. Солунян 1:1",
			"1-а послання св. апостола Павла до солунян 1:1",
			"1-а послання св апостола Павла до солунян 1:1",
			"1-а послання апостола Павла до солунян 1:1",
			"1-а послання до фессалонікійців 1:1",
			"1-а послання до салонікійців 1:1",
			"1-а послання до солунян 1:1",
			"1-а фессалонікійців 1:1",
			"1-а до солунян 1:1",
			"1-а Солуньці 1:1",
			"1-а Солунян 1:1",
			"1-а. послання св. апостола Павла до солунян 1:1",
			"1-а. послання св апостола Павла до солунян 1:1",
			"1-а. послання апостола Павла до солунян 1:1",
			"1-а. послання до фессалонікійців 1:1",
			"1-а. послання до салонікійців 1:1",
			"1-а. послання до солунян 1:1",
			"1-а. фессалонікійців 1:1",
			"1-а. до солунян 1:1",
			"1-а. Солуньці 1:1",
			"1-а. Солунян 1:1",
			"1-е послання св. апостола Павла до солунян 1:1",
			"1-е послання св апостола Павла до солунян 1:1",
			"1-е послання апостола Павла до солунян 1:1",
			"1-е послання до фессалонікійців 1:1",
			"1-е послання до салонікійців 1:1",
			"1-е послання до солунян 1:1",
			"1-е фессалонікійців 1:1",
			"1-е до солунян 1:1",
			"1-е Солуньці 1:1",
			"1-е Солунян 1:1",
			"1-е. послання св. апостола Павла до солунян 1:1",
			"1-е. послання св апостола Павла до солунян 1:1",
			"1-е. послання апостола Павла до солунян 1:1",
			"1-е. послання до фессалонікійців 1:1",
			"1-е. послання до салонікійців 1:1",
			"1-е. послання до солунян 1:1",
			"1-е. фессалонікійців 1:1",
			"1-е. до солунян 1:1",
			"1-е. Солуньці 1:1",
			"1-е. Солунян 1:1",
			"1 послання св. апостола Павла до солунян 1:1",
			"1 послання св апостола Павла до солунян 1:1",
			"1 послання апостола Павла до солунян 1:1",
			"1 послання до фессалонікійців 1:1",
			"1 послання до салонікійців 1:1",
			"1 послання до солунян 1:1",
			"1 фессалонікійців 1:1",
			"1 до солунян 1:1",
			"1 Солуньці 1:1",
			"1 Солунян 1:1",
			"1. послання св. апостола Павла до солунян 1:1",
			"1. послання св апостола Павла до солунян 1:1",
			"1. послання апостола Павла до солунян 1:1",
			"1. послання до фессалонікійців 1:1",
			"1. послання до салонікійців 1:1",
			"1. послання до солунян 1:1",
			"1. фессалонікійців 1:1",
			"1. до солунян 1:1",
			"1. Солуньці 1:1",
			"1. Солунян 1:1",
			"I послання св. апостола Павла до солунян 1:1",
			"I послання св апостола Павла до солунян 1:1",
			"I послання апостола Павла до солунян 1:1",
			"I послання до фессалонікійців 1:1",
			"I послання до салонікійців 1:1",
			"I послання до солунян 1:1",
			"I фессалонікійців 1:1",
			"I до солунян 1:1",
			"I Солуньці 1:1",
			"I Солунян 1:1",
			"I. послання св. апостола Павла до солунян 1:1",
			"I. послання св апостола Павла до солунян 1:1",
			"I. послання апостола Павла до солунян 1:1",
			"I. послання до фессалонікійців 1:1",
			"I. послання до салонікійців 1:1",
			"I. послання до солунян 1:1",
			"I. фессалонікійців 1:1",
			"I. до солунян 1:1",
			"I. Солуньці 1:1",
			"I. Солунян 1:1",
			"Perše poslannja apostola Pavla do solunjan 1:1",
			"1Thess 1:1",
			"1 Сол 1:1",
			"Солунян 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ukr)", () => {
		assert.equal(p.parse("Друга послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге. послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге. послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге. послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге. послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге. послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге. послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге. фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге. до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге. Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друге. Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге. послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге. послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге. послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге. послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге. послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге. послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге. фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге. до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге. Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-ге. Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а. послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а. послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а. послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а. послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а. послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а. послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а. фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а. до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а. Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-а. Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е. послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е. послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е. послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е. послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е. послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е. послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е. фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е. до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е. Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-е. Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. послання св. апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. послання св апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. послання апостола Павла до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. послання до фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. послання до салонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. послання до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. фессалонікійців 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. до солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Солуньці 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Солунян 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhe poslannja apostola Pavla do solunjan 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Сол 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ukr)", () => {
		const samples = [
			"Друга послання св. апостола Павла до солунян 1:1",
			"Друга послання св апостола Павла до солунян 1:1",
			"Друга послання апостола Павла до солунян 1:1",
			"Друга послання до фессалонікійців 1:1",
			"Друга послання до салонікійців 1:1",
			"Друга послання до солунян 1:1",
			"Друга фессалонікійців 1:1",
			"Друга до солунян 1:1",
			"Друга Солуньці 1:1",
			"Друга Солунян 1:1",
			"Друга. послання св. апостола Павла до солунян 1:1",
			"Друга. послання св апостола Павла до солунян 1:1",
			"Друга. послання апостола Павла до солунян 1:1",
			"Друга. послання до фессалонікійців 1:1",
			"Друга. послання до салонікійців 1:1",
			"Друга. послання до солунян 1:1",
			"Друга. фессалонікійців 1:1",
			"Друга. до солунян 1:1",
			"Друга. Солуньці 1:1",
			"Друга. Солунян 1:1",
			"Друге послання св. апостола Павла до солунян 1:1",
			"Друге послання св апостола Павла до солунян 1:1",
			"Друге послання апостола Павла до солунян 1:1",
			"Друге послання до фессалонікійців 1:1",
			"Друге послання до салонікійців 1:1",
			"Друге послання до солунян 1:1",
			"Друге фессалонікійців 1:1",
			"Друге до солунян 1:1",
			"Друге Солуньці 1:1",
			"Друге Солунян 1:1",
			"Друге. послання св. апостола Павла до солунян 1:1",
			"Друге. послання св апостола Павла до солунян 1:1",
			"Друге. послання апостола Павла до солунян 1:1",
			"Друге. послання до фессалонікійців 1:1",
			"Друге. послання до салонікійців 1:1",
			"Друге. послання до солунян 1:1",
			"Друге. фессалонікійців 1:1",
			"Друге. до солунян 1:1",
			"Друге. Солуньці 1:1",
			"Друге. Солунян 1:1",
			"2-ге послання св. апостола Павла до солунян 1:1",
			"2-ге послання св апостола Павла до солунян 1:1",
			"2-ге послання апостола Павла до солунян 1:1",
			"2-ге послання до фессалонікійців 1:1",
			"2-ге послання до салонікійців 1:1",
			"2-ге послання до солунян 1:1",
			"2-ге фессалонікійців 1:1",
			"2-ге до солунян 1:1",
			"2-ге Солуньці 1:1",
			"2-ге Солунян 1:1",
			"2-ге. послання св. апостола Павла до солунян 1:1",
			"2-ге. послання св апостола Павла до солунян 1:1",
			"2-ге. послання апостола Павла до солунян 1:1",
			"2-ге. послання до фессалонікійців 1:1",
			"2-ге. послання до салонікійців 1:1",
			"2-ге. послання до солунян 1:1",
			"2-ге. фессалонікійців 1:1",
			"2-ге. до солунян 1:1",
			"2-ге. Солуньці 1:1",
			"2-ге. Солунян 1:1",
			"2-а послання св. апостола Павла до солунян 1:1",
			"2-а послання св апостола Павла до солунян 1:1",
			"2-а послання апостола Павла до солунян 1:1",
			"2-а послання до фессалонікійців 1:1",
			"2-а послання до салонікійців 1:1",
			"2-а послання до солунян 1:1",
			"2-а фессалонікійців 1:1",
			"2-а до солунян 1:1",
			"2-а Солуньці 1:1",
			"2-а Солунян 1:1",
			"2-а. послання св. апостола Павла до солунян 1:1",
			"2-а. послання св апостола Павла до солунян 1:1",
			"2-а. послання апостола Павла до солунян 1:1",
			"2-а. послання до фессалонікійців 1:1",
			"2-а. послання до салонікійців 1:1",
			"2-а. послання до солунян 1:1",
			"2-а. фессалонікійців 1:1",
			"2-а. до солунян 1:1",
			"2-а. Солуньці 1:1",
			"2-а. Солунян 1:1",
			"2-е послання св. апостола Павла до солунян 1:1",
			"2-е послання св апостола Павла до солунян 1:1",
			"2-е послання апостола Павла до солунян 1:1",
			"2-е послання до фессалонікійців 1:1",
			"2-е послання до салонікійців 1:1",
			"2-е послання до солунян 1:1",
			"2-е фессалонікійців 1:1",
			"2-е до солунян 1:1",
			"2-е Солуньці 1:1",
			"2-е Солунян 1:1",
			"2-е. послання св. апостола Павла до солунян 1:1",
			"2-е. послання св апостола Павла до солунян 1:1",
			"2-е. послання апостола Павла до солунян 1:1",
			"2-е. послання до фессалонікійців 1:1",
			"2-е. послання до салонікійців 1:1",
			"2-е. послання до солунян 1:1",
			"2-е. фессалонікійців 1:1",
			"2-е. до солунян 1:1",
			"2-е. Солуньці 1:1",
			"2-е. Солунян 1:1",
			"2 послання св. апостола Павла до солунян 1:1",
			"2 послання св апостола Павла до солунян 1:1",
			"2 послання апостола Павла до солунян 1:1",
			"2 послання до фессалонікійців 1:1",
			"2 послання до салонікійців 1:1",
			"2 послання до солунян 1:1",
			"2 фессалонікійців 1:1",
			"2 до солунян 1:1",
			"2 Солуньці 1:1",
			"2 Солунян 1:1",
			"2. послання св. апостола Павла до солунян 1:1",
			"2. послання св апостола Павла до солунян 1:1",
			"2. послання апостола Павла до солунян 1:1",
			"2. послання до фессалонікійців 1:1",
			"2. послання до салонікійців 1:1",
			"2. послання до солунян 1:1",
			"2. фессалонікійців 1:1",
			"2. до солунян 1:1",
			"2. Солуньці 1:1",
			"2. Солунян 1:1",
			"II послання св. апостола Павла до солунян 1:1",
			"II послання св апостола Павла до солунян 1:1",
			"II послання апостола Павла до солунян 1:1",
			"II послання до фессалонікійців 1:1",
			"II послання до салонікійців 1:1",
			"II послання до солунян 1:1",
			"II фессалонікійців 1:1",
			"II до солунян 1:1",
			"II Солуньці 1:1",
			"II Солунян 1:1",
			"II. послання св. апостола Павла до солунян 1:1",
			"II. послання св апостола Павла до солунян 1:1",
			"II. послання апостола Павла до солунян 1:1",
			"II. послання до фессалонікійців 1:1",
			"II. послання до салонікійців 1:1",
			"II. послання до солунян 1:1",
			"II. фессалонікійців 1:1",
			"II. до солунян 1:1",
			"II. Солуньці 1:1",
			"II. Солунян 1:1",
			"Druhe poslannja apostola Pavla do solunjan 1:1",
			"2Thess 1:1",
			"2 Сол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ukr)", () => {
		assert.equal(p.parse("Перша послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша. послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша. послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша. послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша. послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша. послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша. послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша. Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша. Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перша. Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше. послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше. послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше. послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше. послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше. послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше. послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше. Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше. Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Перше. Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше. послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше. послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше. послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше. послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше. послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше. послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше. Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше. Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-ше. Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а. послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а. послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а. послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а. послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а. послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а. послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а. Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а. Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-а. Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е. послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е. послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е. послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е. послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е. послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е. послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е. Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е. Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е. Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. послання св. апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. послання св апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. послання апостола Павла до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. послання до Тимотея 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. послання до Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. послання Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Тимофію 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Тимофія 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Perše poslannja apostola Pavla do Tymofija 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-е Тимофiю 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ukr)", () => {
		const samples = [
			"Перша послання св. апостола Павла до Тимофія 1:1",
			"Перша послання св апостола Павла до Тимофія 1:1",
			"Перша послання апостола Павла до Тимофія 1:1",
			"Перша послання до Тимотея 1:1",
			"Перша послання до Тимофія 1:1",
			"Перша послання Тимофію 1:1",
			"Перша Тимотей 1:1",
			"Перша Тимофію 1:1",
			"Перша Тимофія 1:1",
			"Перша. послання св. апостола Павла до Тимофія 1:1",
			"Перша. послання св апостола Павла до Тимофія 1:1",
			"Перша. послання апостола Павла до Тимофія 1:1",
			"Перша. послання до Тимотея 1:1",
			"Перша. послання до Тимофія 1:1",
			"Перша. послання Тимофію 1:1",
			"Перша. Тимотей 1:1",
			"Перша. Тимофію 1:1",
			"Перша. Тимофія 1:1",
			"Перше послання св. апостола Павла до Тимофія 1:1",
			"Перше послання св апостола Павла до Тимофія 1:1",
			"Перше послання апостола Павла до Тимофія 1:1",
			"Перше послання до Тимотея 1:1",
			"Перше послання до Тимофія 1:1",
			"Перше послання Тимофію 1:1",
			"Перше Тимотей 1:1",
			"Перше Тимофію 1:1",
			"Перше Тимофія 1:1",
			"Перше. послання св. апостола Павла до Тимофія 1:1",
			"Перше. послання св апостола Павла до Тимофія 1:1",
			"Перше. послання апостола Павла до Тимофія 1:1",
			"Перше. послання до Тимотея 1:1",
			"Перше. послання до Тимофія 1:1",
			"Перше. послання Тимофію 1:1",
			"Перше. Тимотей 1:1",
			"Перше. Тимофію 1:1",
			"Перше. Тимофія 1:1",
			"1-ше послання св. апостола Павла до Тимофія 1:1",
			"1-ше послання св апостола Павла до Тимофія 1:1",
			"1-ше послання апостола Павла до Тимофія 1:1",
			"1-ше послання до Тимотея 1:1",
			"1-ше послання до Тимофія 1:1",
			"1-ше послання Тимофію 1:1",
			"1-ше Тимотей 1:1",
			"1-ше Тимофію 1:1",
			"1-ше Тимофія 1:1",
			"1-ше. послання св. апостола Павла до Тимофія 1:1",
			"1-ше. послання св апостола Павла до Тимофія 1:1",
			"1-ше. послання апостола Павла до Тимофія 1:1",
			"1-ше. послання до Тимотея 1:1",
			"1-ше. послання до Тимофія 1:1",
			"1-ше. послання Тимофію 1:1",
			"1-ше. Тимотей 1:1",
			"1-ше. Тимофію 1:1",
			"1-ше. Тимофія 1:1",
			"1-а послання св. апостола Павла до Тимофія 1:1",
			"1-а послання св апостола Павла до Тимофія 1:1",
			"1-а послання апостола Павла до Тимофія 1:1",
			"1-а послання до Тимотея 1:1",
			"1-а послання до Тимофія 1:1",
			"1-а послання Тимофію 1:1",
			"1-а Тимотей 1:1",
			"1-а Тимофію 1:1",
			"1-а Тимофія 1:1",
			"1-а. послання св. апостола Павла до Тимофія 1:1",
			"1-а. послання св апостола Павла до Тимофія 1:1",
			"1-а. послання апостола Павла до Тимофія 1:1",
			"1-а. послання до Тимотея 1:1",
			"1-а. послання до Тимофія 1:1",
			"1-а. послання Тимофію 1:1",
			"1-а. Тимотей 1:1",
			"1-а. Тимофію 1:1",
			"1-а. Тимофія 1:1",
			"1-е послання св. апостола Павла до Тимофія 1:1",
			"1-е послання св апостола Павла до Тимофія 1:1",
			"1-е послання апостола Павла до Тимофія 1:1",
			"1-е послання до Тимотея 1:1",
			"1-е послання до Тимофія 1:1",
			"1-е послання Тимофію 1:1",
			"1-е Тимотей 1:1",
			"1-е Тимофію 1:1",
			"1-е Тимофія 1:1",
			"1-е. послання св. апостола Павла до Тимофія 1:1",
			"1-е. послання св апостола Павла до Тимофія 1:1",
			"1-е. послання апостола Павла до Тимофія 1:1",
			"1-е. послання до Тимотея 1:1",
			"1-е. послання до Тимофія 1:1",
			"1-е. послання Тимофію 1:1",
			"1-е. Тимотей 1:1",
			"1-е. Тимофію 1:1",
			"1-е. Тимофія 1:1",
			"1 послання св. апостола Павла до Тимофія 1:1",
			"1 послання св апостола Павла до Тимофія 1:1",
			"1 послання апостола Павла до Тимофія 1:1",
			"1 послання до Тимотея 1:1",
			"1 послання до Тимофія 1:1",
			"1 послання Тимофію 1:1",
			"1 Тимотей 1:1",
			"1 Тимофію 1:1",
			"1 Тимофія 1:1",
			"1. послання св. апостола Павла до Тимофія 1:1",
			"1. послання св апостола Павла до Тимофія 1:1",
			"1. послання апостола Павла до Тимофія 1:1",
			"1. послання до Тимотея 1:1",
			"1. послання до Тимофія 1:1",
			"1. послання Тимофію 1:1",
			"1. Тимотей 1:1",
			"1. Тимофію 1:1",
			"1. Тимофія 1:1",
			"I послання св. апостола Павла до Тимофія 1:1",
			"I послання св апостола Павла до Тимофія 1:1",
			"I послання апостола Павла до Тимофія 1:1",
			"I послання до Тимотея 1:1",
			"I послання до Тимофія 1:1",
			"I послання Тимофію 1:1",
			"I Тимотей 1:1",
			"I Тимофію 1:1",
			"I Тимофія 1:1",
			"I. послання св. апостола Павла до Тимофія 1:1",
			"I. послання св апостола Павла до Тимофія 1:1",
			"I. послання апостола Павла до Тимофія 1:1",
			"I. послання до Тимотея 1:1",
			"I. послання до Тимофія 1:1",
			"I. послання Тимофію 1:1",
			"I. Тимотей 1:1",
			"I. Тимофію 1:1",
			"I. Тимофія 1:1",
			"Perše poslannja apostola Pavla do Tymofija 1:1",
			"1 Тим 1:1",
			"1Tim 1:1",
			"1-е Тимофiю 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ukr)", () => {
		assert.equal(p.parse("Друга послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга. послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга. послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга. послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга. послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга. послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга. послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга. Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга. Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга. Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге. послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге. послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге. послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге. послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге. послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге. послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге. Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге. Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друге. Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге. послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге. послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге. послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге. послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге. послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге. послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге. Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге. Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-ге. Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а. послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а. послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а. послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а. послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а. послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а. послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а. Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а. Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-а. Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е. послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е. послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е. послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е. послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е. послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е. послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е. Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е. Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е. Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. послання св. апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. послання св апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. послання апостола Павла до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. послання до Тимотея 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. послання до Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. послання Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Тимофію 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Тимофія 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhe poslannja apostola Pavla do Tymofija 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-е Тимофiю 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ukr)", () => {
		const samples = [
			"Друга послання св. апостола Павла до Тимофія 1:1",
			"Друга послання св апостола Павла до Тимофія 1:1",
			"Друга послання апостола Павла до Тимофія 1:1",
			"Друга послання до Тимотея 1:1",
			"Друга послання до Тимофія 1:1",
			"Друга послання Тимофію 1:1",
			"Друга Тимотей 1:1",
			"Друга Тимофію 1:1",
			"Друга Тимофія 1:1",
			"Друга. послання св. апостола Павла до Тимофія 1:1",
			"Друга. послання св апостола Павла до Тимофія 1:1",
			"Друга. послання апостола Павла до Тимофія 1:1",
			"Друга. послання до Тимотея 1:1",
			"Друга. послання до Тимофія 1:1",
			"Друга. послання Тимофію 1:1",
			"Друга. Тимотей 1:1",
			"Друга. Тимофію 1:1",
			"Друга. Тимофія 1:1",
			"Друге послання св. апостола Павла до Тимофія 1:1",
			"Друге послання св апостола Павла до Тимофія 1:1",
			"Друге послання апостола Павла до Тимофія 1:1",
			"Друге послання до Тимотея 1:1",
			"Друге послання до Тимофія 1:1",
			"Друге послання Тимофію 1:1",
			"Друге Тимотей 1:1",
			"Друге Тимофію 1:1",
			"Друге Тимофія 1:1",
			"Друге. послання св. апостола Павла до Тимофія 1:1",
			"Друге. послання св апостола Павла до Тимофія 1:1",
			"Друге. послання апостола Павла до Тимофія 1:1",
			"Друге. послання до Тимотея 1:1",
			"Друге. послання до Тимофія 1:1",
			"Друге. послання Тимофію 1:1",
			"Друге. Тимотей 1:1",
			"Друге. Тимофію 1:1",
			"Друге. Тимофія 1:1",
			"2-ге послання св. апостола Павла до Тимофія 1:1",
			"2-ге послання св апостола Павла до Тимофія 1:1",
			"2-ге послання апостола Павла до Тимофія 1:1",
			"2-ге послання до Тимотея 1:1",
			"2-ге послання до Тимофія 1:1",
			"2-ге послання Тимофію 1:1",
			"2-ге Тимотей 1:1",
			"2-ге Тимофію 1:1",
			"2-ге Тимофія 1:1",
			"2-ге. послання св. апостола Павла до Тимофія 1:1",
			"2-ге. послання св апостола Павла до Тимофія 1:1",
			"2-ге. послання апостола Павла до Тимофія 1:1",
			"2-ге. послання до Тимотея 1:1",
			"2-ге. послання до Тимофія 1:1",
			"2-ге. послання Тимофію 1:1",
			"2-ге. Тимотей 1:1",
			"2-ге. Тимофію 1:1",
			"2-ге. Тимофія 1:1",
			"2-а послання св. апостола Павла до Тимофія 1:1",
			"2-а послання св апостола Павла до Тимофія 1:1",
			"2-а послання апостола Павла до Тимофія 1:1",
			"2-а послання до Тимотея 1:1",
			"2-а послання до Тимофія 1:1",
			"2-а послання Тимофію 1:1",
			"2-а Тимотей 1:1",
			"2-а Тимофію 1:1",
			"2-а Тимофія 1:1",
			"2-а. послання св. апостола Павла до Тимофія 1:1",
			"2-а. послання св апостола Павла до Тимофія 1:1",
			"2-а. послання апостола Павла до Тимофія 1:1",
			"2-а. послання до Тимотея 1:1",
			"2-а. послання до Тимофія 1:1",
			"2-а. послання Тимофію 1:1",
			"2-а. Тимотей 1:1",
			"2-а. Тимофію 1:1",
			"2-а. Тимофія 1:1",
			"2-е послання св. апостола Павла до Тимофія 1:1",
			"2-е послання св апостола Павла до Тимофія 1:1",
			"2-е послання апостола Павла до Тимофія 1:1",
			"2-е послання до Тимотея 1:1",
			"2-е послання до Тимофія 1:1",
			"2-е послання Тимофію 1:1",
			"2-е Тимотей 1:1",
			"2-е Тимофію 1:1",
			"2-е Тимофія 1:1",
			"2-е. послання св. апостола Павла до Тимофія 1:1",
			"2-е. послання св апостола Павла до Тимофія 1:1",
			"2-е. послання апостола Павла до Тимофія 1:1",
			"2-е. послання до Тимотея 1:1",
			"2-е. послання до Тимофія 1:1",
			"2-е. послання Тимофію 1:1",
			"2-е. Тимотей 1:1",
			"2-е. Тимофію 1:1",
			"2-е. Тимофія 1:1",
			"2 послання св. апостола Павла до Тимофія 1:1",
			"2 послання св апостола Павла до Тимофія 1:1",
			"2 послання апостола Павла до Тимофія 1:1",
			"2 послання до Тимотея 1:1",
			"2 послання до Тимофія 1:1",
			"2 послання Тимофію 1:1",
			"2 Тимотей 1:1",
			"2 Тимофію 1:1",
			"2 Тимофія 1:1",
			"2. послання св. апостола Павла до Тимофія 1:1",
			"2. послання св апостола Павла до Тимофія 1:1",
			"2. послання апостола Павла до Тимофія 1:1",
			"2. послання до Тимотея 1:1",
			"2. послання до Тимофія 1:1",
			"2. послання Тимофію 1:1",
			"2. Тимотей 1:1",
			"2. Тимофію 1:1",
			"2. Тимофія 1:1",
			"II послання св. апостола Павла до Тимофія 1:1",
			"II послання св апостола Павла до Тимофія 1:1",
			"II послання апостола Павла до Тимофія 1:1",
			"II послання до Тимотея 1:1",
			"II послання до Тимофія 1:1",
			"II послання Тимофію 1:1",
			"II Тимотей 1:1",
			"II Тимофію 1:1",
			"II Тимофія 1:1",
			"II. послання св. апостола Павла до Тимофія 1:1",
			"II. послання св апостола Павла до Тимофія 1:1",
			"II. послання апостола Павла до Тимофія 1:1",
			"II. послання до Тимотея 1:1",
			"II. послання до Тимофія 1:1",
			"II. послання Тимофію 1:1",
			"II. Тимотей 1:1",
			"II. Тимофію 1:1",
			"II. Тимофія 1:1",
			"Druhe poslannja apostola Pavla do Tymofija 1:1",
			"2 Тим 1:1",
			"2Tim 1:1",
			"2-е Тимофiю 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ukr)", () => {
		assert.equal(p.parse("Послання св. апостола Павла до Тита 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Послання св апостола Павла до Тита 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Poslannja apostola Pavla do Tyta 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Послання апостола Павла до Тита 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Послання до Тита 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Послан ня до Тита 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("До Тита 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тита 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ukr)", () => {
		const samples = [
			"Послання св. апостола Павла до Тита 1:1",
			"Послання св апостола Павла до Тита 1:1",
			"Poslannja apostola Pavla do Tyta 1:1",
			"Послання апостола Павла до Тита 1:1",
			"Послання до Тита 1:1",
			"Послан ня до Тита 1:1",
			"До Тита 1:1",
			"Titus 1:1",
			"Тита 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ukr)", () => {
		assert.equal(p.parse("Послання св. апостола Павла до Филимона 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Послання св апостола Павла до Филимона 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Poslannja apostola Pavla do Fylymona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Послання апостола Павла до Филимона 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Послання до Филимона 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("До Филимона 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филимона 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филимон 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филим 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ukr)", () => {
		const samples = [
			"Послання св. апостола Павла до Филимона 1:1",
			"Послання св апостола Павла до Филимона 1:1",
			"Poslannja apostola Pavla do Fylymona 1:1",
			"Послання апостола Павла до Филимона 1:1",
			"Послання до Филимона 1:1",
			"До Филимона 1:1",
			"Филимона 1:1",
			"Филимон 1:1",
			"Филим 1:1",
			"Phlm 1:1",
			"Флм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ukr)", () => {
		assert.equal(p.parse("Poslannja do jevreïv 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Послан ня до Євреїв 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Послання до євреїв 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("До євреїв 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Євреїв 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Євреї 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Євр 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ukr)", () => {
		const samples = [
			"Poslannja do jevreïv 1:1",
			"Послан ня до Євреїв 1:1",
			"Послання до євреїв 1:1",
			"До євреїв 1:1",
			"Євреїв 1:1",
			"Євреї 1:1",
			"Heb 1:1",
			"Євр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ukr)", () => {
		assert.equal(p.parse("Соборне послання св. апостола Якова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Соборне послання св апостола Якова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Poslannja apostola Jakova 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Послання апостола Якова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Соборне послання Якова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Послання Якова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Якова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Яков 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Як 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ukr)", () => {
		const samples = [
			"Соборне послання св. апостола Якова 1:1",
			"Соборне послання св апостола Якова 1:1",
			"Poslannja apostola Jakova 1:1",
			"Послання апостола Якова 1:1",
			"Соборне послання Якова 1:1",
			"Послання Якова 1:1",
			"Якова 1:1",
			"Яков 1:1",
			"Jas 1:1",
			"Як 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ukr)", () => {
		assert.equal(p.parse("Перша соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша. соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша. соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша. соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша. послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша. соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша. послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша. Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перша. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше. соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше. соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше. соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше. послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше. соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше. послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше. Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Перше. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше. соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше. соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше. соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше. послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше. соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше. послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше. Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-ше. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а. соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а. соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а. соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а. послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а. соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а. послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а. Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-а. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е. соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е. соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е. соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е. послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е. соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е. послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е. Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-е. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. соборне послання св. апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. соборне послання св апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. соборне послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. послання апостола Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. соборне послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. послання Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Петрово 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Perše poslannja apostola Petra 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ukr)", () => {
		const samples = [
			"Перша соборне послання св. апостола Петра 1:1",
			"Перша соборне послання св апостола Петра 1:1",
			"Перша соборне послання апостола Петра 1:1",
			"Перша послання апостола Петра 1:1",
			"Перша соборне послання Петра 1:1",
			"Перша послання Петра 1:1",
			"Перша Петрово 1:1",
			"Перша Петра 1:1",
			"Перша. соборне послання св. апостола Петра 1:1",
			"Перша. соборне послання св апостола Петра 1:1",
			"Перша. соборне послання апостола Петра 1:1",
			"Перша. послання апостола Петра 1:1",
			"Перша. соборне послання Петра 1:1",
			"Перша. послання Петра 1:1",
			"Перша. Петрово 1:1",
			"Перша. Петра 1:1",
			"Перше соборне послання св. апостола Петра 1:1",
			"Перше соборне послання св апостола Петра 1:1",
			"Перше соборне послання апостола Петра 1:1",
			"Перше послання апостола Петра 1:1",
			"Перше соборне послання Петра 1:1",
			"Перше послання Петра 1:1",
			"Перше Петрово 1:1",
			"Перше Петра 1:1",
			"Перше. соборне послання св. апостола Петра 1:1",
			"Перше. соборне послання св апостола Петра 1:1",
			"Перше. соборне послання апостола Петра 1:1",
			"Перше. послання апостола Петра 1:1",
			"Перше. соборне послання Петра 1:1",
			"Перше. послання Петра 1:1",
			"Перше. Петрово 1:1",
			"Перше. Петра 1:1",
			"1-ше соборне послання св. апостола Петра 1:1",
			"1-ше соборне послання св апостола Петра 1:1",
			"1-ше соборне послання апостола Петра 1:1",
			"1-ше послання апостола Петра 1:1",
			"1-ше соборне послання Петра 1:1",
			"1-ше послання Петра 1:1",
			"1-ше Петрово 1:1",
			"1-ше Петра 1:1",
			"1-ше. соборне послання св. апостола Петра 1:1",
			"1-ше. соборне послання св апостола Петра 1:1",
			"1-ше. соборне послання апостола Петра 1:1",
			"1-ше. послання апостола Петра 1:1",
			"1-ше. соборне послання Петра 1:1",
			"1-ше. послання Петра 1:1",
			"1-ше. Петрово 1:1",
			"1-ше. Петра 1:1",
			"1-а соборне послання св. апостола Петра 1:1",
			"1-а соборне послання св апостола Петра 1:1",
			"1-а соборне послання апостола Петра 1:1",
			"1-а послання апостола Петра 1:1",
			"1-а соборне послання Петра 1:1",
			"1-а послання Петра 1:1",
			"1-а Петрово 1:1",
			"1-а Петра 1:1",
			"1-а. соборне послання св. апостола Петра 1:1",
			"1-а. соборне послання св апостола Петра 1:1",
			"1-а. соборне послання апостола Петра 1:1",
			"1-а. послання апостола Петра 1:1",
			"1-а. соборне послання Петра 1:1",
			"1-а. послання Петра 1:1",
			"1-а. Петрово 1:1",
			"1-а. Петра 1:1",
			"1-е соборне послання св. апостола Петра 1:1",
			"1-е соборне послання св апостола Петра 1:1",
			"1-е соборне послання апостола Петра 1:1",
			"1-е послання апостола Петра 1:1",
			"1-е соборне послання Петра 1:1",
			"1-е послання Петра 1:1",
			"1-е Петрово 1:1",
			"1-е Петра 1:1",
			"1-е. соборне послання св. апостола Петра 1:1",
			"1-е. соборне послання св апостола Петра 1:1",
			"1-е. соборне послання апостола Петра 1:1",
			"1-е. послання апостола Петра 1:1",
			"1-е. соборне послання Петра 1:1",
			"1-е. послання Петра 1:1",
			"1-е. Петрово 1:1",
			"1-е. Петра 1:1",
			"1 соборне послання св. апостола Петра 1:1",
			"1 соборне послання св апостола Петра 1:1",
			"1 соборне послання апостола Петра 1:1",
			"1 послання апостола Петра 1:1",
			"1 соборне послання Петра 1:1",
			"1 послання Петра 1:1",
			"1 Петрово 1:1",
			"1 Петра 1:1",
			"1. соборне послання св. апостола Петра 1:1",
			"1. соборне послання св апостола Петра 1:1",
			"1. соборне послання апостола Петра 1:1",
			"1. послання апостола Петра 1:1",
			"1. соборне послання Петра 1:1",
			"1. послання Петра 1:1",
			"1. Петрово 1:1",
			"1. Петра 1:1",
			"I соборне послання св. апостола Петра 1:1",
			"I соборне послання св апостола Петра 1:1",
			"I соборне послання апостола Петра 1:1",
			"I послання апостола Петра 1:1",
			"I соборне послання Петра 1:1",
			"I послання Петра 1:1",
			"I Петрово 1:1",
			"I Петра 1:1",
			"I. соборне послання св. апостола Петра 1:1",
			"I. соборне послання св апостола Петра 1:1",
			"I. соборне послання апостола Петра 1:1",
			"I. послання апостола Петра 1:1",
			"I. соборне послання Петра 1:1",
			"I. послання Петра 1:1",
			"I. Петрово 1:1",
			"I. Петра 1:1",
			"Perše poslannja apostola Petra 1:1",
			"1 Петр 1:1",
			"1 Пет 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ukr)", () => {
		assert.equal(p.parse("Друга соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга. соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга. соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга. соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга. послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга. соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга. послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга. Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге. соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге. соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге. соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге. послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге. соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге. послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге. Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друге. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге. соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге. соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге. соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге. послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге. соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге. послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге. Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-ге. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а. соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а. соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а. соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а. послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а. соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а. послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а. Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-а. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е. соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е. соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е. соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е. послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е. соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е. послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е. Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-е. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. соборне послання св. апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. соборне послання св апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. соборне послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. послання апостола Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. соборне послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. послання Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Петрово 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhe poslannja apostola Petra 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ukr)", () => {
		const samples = [
			"Друга соборне послання св. апостола Петра 1:1",
			"Друга соборне послання св апостола Петра 1:1",
			"Друга соборне послання апостола Петра 1:1",
			"Друга послання апостола Петра 1:1",
			"Друга соборне послання Петра 1:1",
			"Друга послання Петра 1:1",
			"Друга Петрово 1:1",
			"Друга Петра 1:1",
			"Друга. соборне послання св. апостола Петра 1:1",
			"Друга. соборне послання св апостола Петра 1:1",
			"Друга. соборне послання апостола Петра 1:1",
			"Друга. послання апостола Петра 1:1",
			"Друга. соборне послання Петра 1:1",
			"Друга. послання Петра 1:1",
			"Друга. Петрово 1:1",
			"Друга. Петра 1:1",
			"Друге соборне послання св. апостола Петра 1:1",
			"Друге соборне послання св апостола Петра 1:1",
			"Друге соборне послання апостола Петра 1:1",
			"Друге послання апостола Петра 1:1",
			"Друге соборне послання Петра 1:1",
			"Друге послання Петра 1:1",
			"Друге Петрово 1:1",
			"Друге Петра 1:1",
			"Друге. соборне послання св. апостола Петра 1:1",
			"Друге. соборне послання св апостола Петра 1:1",
			"Друге. соборне послання апостола Петра 1:1",
			"Друге. послання апостола Петра 1:1",
			"Друге. соборне послання Петра 1:1",
			"Друге. послання Петра 1:1",
			"Друге. Петрово 1:1",
			"Друге. Петра 1:1",
			"2-ге соборне послання св. апостола Петра 1:1",
			"2-ге соборне послання св апостола Петра 1:1",
			"2-ге соборне послання апостола Петра 1:1",
			"2-ге послання апостола Петра 1:1",
			"2-ге соборне послання Петра 1:1",
			"2-ге послання Петра 1:1",
			"2-ге Петрово 1:1",
			"2-ге Петра 1:1",
			"2-ге. соборне послання св. апостола Петра 1:1",
			"2-ге. соборне послання св апостола Петра 1:1",
			"2-ге. соборне послання апостола Петра 1:1",
			"2-ге. послання апостола Петра 1:1",
			"2-ге. соборне послання Петра 1:1",
			"2-ге. послання Петра 1:1",
			"2-ге. Петрово 1:1",
			"2-ге. Петра 1:1",
			"2-а соборне послання св. апостола Петра 1:1",
			"2-а соборне послання св апостола Петра 1:1",
			"2-а соборне послання апостола Петра 1:1",
			"2-а послання апостола Петра 1:1",
			"2-а соборне послання Петра 1:1",
			"2-а послання Петра 1:1",
			"2-а Петрово 1:1",
			"2-а Петра 1:1",
			"2-а. соборне послання св. апостола Петра 1:1",
			"2-а. соборне послання св апостола Петра 1:1",
			"2-а. соборне послання апостола Петра 1:1",
			"2-а. послання апостола Петра 1:1",
			"2-а. соборне послання Петра 1:1",
			"2-а. послання Петра 1:1",
			"2-а. Петрово 1:1",
			"2-а. Петра 1:1",
			"2-е соборне послання св. апостола Петра 1:1",
			"2-е соборне послання св апостола Петра 1:1",
			"2-е соборне послання апостола Петра 1:1",
			"2-е послання апостола Петра 1:1",
			"2-е соборне послання Петра 1:1",
			"2-е послання Петра 1:1",
			"2-е Петрово 1:1",
			"2-е Петра 1:1",
			"2-е. соборне послання св. апостола Петра 1:1",
			"2-е. соборне послання св апостола Петра 1:1",
			"2-е. соборне послання апостола Петра 1:1",
			"2-е. послання апостола Петра 1:1",
			"2-е. соборне послання Петра 1:1",
			"2-е. послання Петра 1:1",
			"2-е. Петрово 1:1",
			"2-е. Петра 1:1",
			"2 соборне послання св. апостола Петра 1:1",
			"2 соборне послання св апостола Петра 1:1",
			"2 соборне послання апостола Петра 1:1",
			"2 послання апостола Петра 1:1",
			"2 соборне послання Петра 1:1",
			"2 послання Петра 1:1",
			"2 Петрово 1:1",
			"2 Петра 1:1",
			"2. соборне послання св. апостола Петра 1:1",
			"2. соборне послання св апостола Петра 1:1",
			"2. соборне послання апостола Петра 1:1",
			"2. послання апостола Петра 1:1",
			"2. соборне послання Петра 1:1",
			"2. послання Петра 1:1",
			"2. Петрово 1:1",
			"2. Петра 1:1",
			"II соборне послання св. апостола Петра 1:1",
			"II соборне послання св апостола Петра 1:1",
			"II соборне послання апостола Петра 1:1",
			"II послання апостола Петра 1:1",
			"II соборне послання Петра 1:1",
			"II послання Петра 1:1",
			"II Петрово 1:1",
			"II Петра 1:1",
			"II. соборне послання св. апостола Петра 1:1",
			"II. соборне послання св апостола Петра 1:1",
			"II. соборне послання апостола Петра 1:1",
			"II. послання апостола Петра 1:1",
			"II. соборне послання Петра 1:1",
			"II. послання Петра 1:1",
			"II. Петрово 1:1",
			"II. Петра 1:1",
			"Druhe poslannja apostola Petra 1:1",
			"2 Петр 1:1",
			"2 Пет 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ukr)", () => {
		assert.equal(p.parse("Соборне послання св. апостола Юди 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Соборне послання св апостола Юди 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Poslannja apostola Judy 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Послання апостола Юди 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Соборне послання Юди 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Послання Іуди 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Послання Юди 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Іуд 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Юда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Юди 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Юд 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Іуди 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ukr)", () => {
		const samples = [
			"Соборне послання св. апостола Юди 1:1",
			"Соборне послання св апостола Юди 1:1",
			"Poslannja apostola Judy 1:1",
			"Послання апостола Юди 1:1",
			"Соборне послання Юди 1:1",
			"Послання Іуди 1:1",
			"Послання Юди 1:1",
			"Jude 1:1",
			"Іуд 1:1",
			"Юда 1:1",
			"Юди 1:1",
			"Юд 1:1",
			"Іуди 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (ukr)", () => {
		assert.equal(p.parse("Книга Товита 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Товита 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Товит 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Тов 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (ukr)", () => {
		const samples = [
			"Книга Товита 1:1",
			"Товита 1:1",
			"Товит 1:1",
			"Tob 1:1",
			"Тов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (ukr)", () => {
		assert.equal(p.parse("Книга Юдити 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Юдити 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (ukr)", () => {
		const samples = [
			"Книга Юдити 1:1",
			"Юдити 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (ukr)", () => {
		assert.equal(p.parse("Варуха 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Вар 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (ukr)", () => {
		const samples = [
			"Варуха 1:1",
			"Bar 1:1",
			"Вар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (ukr)", () => {
		assert.equal(p.parse("Сусанна 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Сус 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (ukr)", () => {
		const samples = [
			"Сусанна 1:1",
			"Sus 1:1",
			"Сус 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (ukr)", () => {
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
describe("Parser helper should handle chapters (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (ukr)", () => {
		assert.equal(p.parse("Titus 1:1, глави 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 глави 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, глава 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 глава 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, гл 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 гл 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, розділ 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 розділ 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, розд 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 розд 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (ukr)", () => {
		assert.equal(p.parse("Exod 1:1 вірші 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm вірші 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 вірш 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm вірш 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (ukr)", () => {
		assert.equal(p.parse("Exod 1:1 і 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 і 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (ukr)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (ukr)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ukr)", () => {
		assert.deepEqual(p.parse("Lev 1 (ERV)").osis_and_translations(), [["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ukr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Перша соборне послання св. апостола Іоанна - Третя соборне послання св. апостола Іоанна").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Перша соборне послання св. апостола Іоанна – Третя соборне послання св. апостола Іоанна").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Перша соборне послання св. апостола Іоанна — Третя соборне послання св. апостола Іоанна").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (ukr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
describe("Custom tests (ukr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should not read a verse number as the start of the next book's name", () => {
		assert.equal(p.parse("Ам 1:1м").osis(), "Amos.1.1");
	});
});
