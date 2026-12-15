import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/srp.js";

describe("Localized book Gen (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (srp)", () => {
		assert.equal(p.parse("Прва Мојсијева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Прва Мојс 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Прва Мој 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Прва. Мојсијева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Прва. Мојс 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Прва. Мој 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Мојсијева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Мојс 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Мој 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Мојсијева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Мојс 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Мој 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Мојсијева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Мојс 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Мој 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. Мојсијева 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. Мојс 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. Мој 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Постање 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Пост 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mojsijeva 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Postanak 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (srp)", () => {
		const samples = [
			"Прва Мојсијева 1:1",
			"Прва Мојс 1:1",
			"Прва Мој 1:1",
			"Прва. Мојсијева 1:1",
			"Прва. Мојс 1:1",
			"Прва. Мој 1:1",
			"1 Мојсијева 1:1",
			"1 Мојс 1:1",
			"1 Мој 1:1",
			"1. Мојсијева 1:1",
			"1. Мојс 1:1",
			"1. Мој 1:1",
			"I Мојсијева 1:1",
			"I Мојс 1:1",
			"I Мој 1:1",
			"I. Мојсијева 1:1",
			"I. Мојс 1:1",
			"I. Мој 1:1",
			"Постање 1:1",
			"Пост 1:1",
			"Gen 1:1",
			"1. Mojsijeva 1:1",
			"Postanak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (srp)", () => {
		assert.equal(p.parse("Друга Мојсијева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Друга Мојс 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Друга Мој 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Друга. Мојсијева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Друга. Мојс 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Друга. Мој 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Мојсијева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Мојс 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Мој 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Мојсијева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Мојс 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Мој 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Мојсијева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Мојс 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Мој 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. Мојсијева 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. Мојс 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. Мој 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Егзодус 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Излазак 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Изл 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mojsijeva 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Izlazak 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (srp)", () => {
		const samples = [
			"Друга Мојсијева 1:1",
			"Друга Мојс 1:1",
			"Друга Мој 1:1",
			"Друга. Мојсијева 1:1",
			"Друга. Мојс 1:1",
			"Друга. Мој 1:1",
			"2 Мојсијева 1:1",
			"2 Мојс 1:1",
			"2 Мој 1:1",
			"2. Мојсијева 1:1",
			"2. Мојс 1:1",
			"2. Мој 1:1",
			"II Мојсијева 1:1",
			"II Мојс 1:1",
			"II Мој 1:1",
			"II. Мојсијева 1:1",
			"II. Мојс 1:1",
			"II. Мој 1:1",
			"Егзодус 1:1",
			"Излазак 1:1",
			"Exod 1:1",
			"Изл 1:1",
			"2. Mojsijeva 1:1",
			"Izlazak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (srp)", () => {
		assert.equal(p.parse("Трећом Мојсијева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трећом Мојс 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трећом Мој 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трећом. Мојсијева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трећом. Мојс 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трећом. Мој 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трећа Мојсијева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трећа Мојс 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трећа Мој 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трећа. Мојсијева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трећа. Мојс 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Трећа. Мој 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Мојсијева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Мојс 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Мој 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Мојсијева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Мојс 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Мој 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Мојсијева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Мојс 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Мој 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. Мојсијева 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. Мојс 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. Мој 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Левитска 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лев 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mojsijeva 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levitski Zakonik 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (srp)", () => {
		const samples = [
			"Трећом Мојсијева 1:1",
			"Трећом Мојс 1:1",
			"Трећом Мој 1:1",
			"Трећом. Мојсијева 1:1",
			"Трећом. Мојс 1:1",
			"Трећом. Мој 1:1",
			"Трећа Мојсијева 1:1",
			"Трећа Мојс 1:1",
			"Трећа Мој 1:1",
			"Трећа. Мојсијева 1:1",
			"Трећа. Мојс 1:1",
			"Трећа. Мој 1:1",
			"3 Мојсијева 1:1",
			"3 Мојс 1:1",
			"3 Мој 1:1",
			"3. Мојсијева 1:1",
			"3. Мојс 1:1",
			"3. Мој 1:1",
			"III Мојсијева 1:1",
			"III Мојс 1:1",
			"III Мој 1:1",
			"III. Мојсијева 1:1",
			"III. Мојс 1:1",
			"III. Мој 1:1",
			"Левитска 1:1",
			"Lev 1:1",
			"Лев 1:1",
			"3. Mojsijeva 1:1",
			"Levitski Zakonik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (srp)", () => {
		assert.equal(p.parse("Четврта Мојсијева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Четврта Мојс 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Четврта Мој 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Четврта. Мојсијева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Четврта. Мојс 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Четврта. Мој 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Мојсијева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Мојс 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Мој 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Мојсијева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Мојс 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Мој 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Мојсијева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Мојс 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Мој 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. Мојсијева 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. Мојс 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. Мој 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Бројеви 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Бр 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mojsijeva 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Brojevi 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (srp)", () => {
		const samples = [
			"Четврта Мојсијева 1:1",
			"Четврта Мојс 1:1",
			"Четврта Мој 1:1",
			"Четврта. Мојсијева 1:1",
			"Четврта. Мојс 1:1",
			"Четврта. Мој 1:1",
			"4 Мојсијева 1:1",
			"4 Мојс 1:1",
			"4 Мој 1:1",
			"4. Мојсијева 1:1",
			"4. Мојс 1:1",
			"4. Мој 1:1",
			"IV Мојсијева 1:1",
			"IV Мојс 1:1",
			"IV Мој 1:1",
			"IV. Мојсијева 1:1",
			"IV. Мојс 1:1",
			"IV. Мој 1:1",
			"Бројеви 1:1",
			"Num 1:1",
			"Бр 1:1",
			"4. Mojsijeva 1:1",
			"Brojevi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (srp)", () => {
		assert.equal(p.parse("Пета Мојсијева 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Пета Мојс 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Пета Мој 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Пета. Мојсијева 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Пета. Мојс 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Пета. Мој 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Мојсијева 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Мојс 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Мој 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Мојсијева 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Мојс 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Мој 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V Мојсијева 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V Мојс 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V Мој 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V. Мојсијева 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V. Мојс 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V. Мој 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Поновљени закони 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Понз 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mojsijeva 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ponovljeni Zakon 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (srp)", () => {
		const samples = [
			"Пета Мојсијева 1:1",
			"Пета Мојс 1:1",
			"Пета Мој 1:1",
			"Пета. Мојсијева 1:1",
			"Пета. Мојс 1:1",
			"Пета. Мој 1:1",
			"5 Мојсијева 1:1",
			"5 Мојс 1:1",
			"5 Мој 1:1",
			"5. Мојсијева 1:1",
			"5. Мојс 1:1",
			"5. Мој 1:1",
			"V Мојсијева 1:1",
			"V Мојс 1:1",
			"V Мој 1:1",
			"V. Мојсијева 1:1",
			"V. Мојс 1:1",
			"V. Мој 1:1",
			"Поновљени закони 1:1",
			"Deut 1:1",
			"Понз 1:1",
			"5. Mojsijeva 1:1",
			"Ponovljeni Zakon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (srp)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (srp)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (srp)", () => {
		assert.equal(p.parse("Премудрости Исуса сина Сирахова 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Еклезијастикус 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Сирина 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("ИсС 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Сир 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (srp)", () => {
		const samples = [
			"Премудрости Исуса сина Сирахова 1:1",
			"Еклезијастикус 1:1",
			"Сирина 1:1",
			"Sir 1:1",
			"ИсС 1:1",
			"Сир 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (srp)", () => {
		assert.equal(p.parse("Премудорсти Соломонове 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Мудрости Соломонове 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Мудрости 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Прем Сол 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (srp)", () => {
		const samples = [
			"Премудорсти Соломонове 1:1",
			"Мудрости Соломонове 1:1",
			"Мудрости 1:1",
			"Прем Сол 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (srp)", () => {
		assert.equal(p.parse("Плач Јеремијин 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плач 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Тужбалице 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Plač Jeremijin 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Tužbalice 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (srp)", () => {
		const samples = [
			"Плач Јеремијин 1:1",
			"Плач 1:1",
			"Lam 1:1",
			"Тужбалице 1:1",
			"Plač Jeremijin 1:1",
			"Tužbalice 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (srp)", () => {
		assert.equal(p.parse("Посланица Јеремијина 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Писма Јеремије 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (srp)", () => {
		const samples = [
			"Посланица Јеремијина 1:1",
			"Писма Јеремије 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (srp)", () => {
		assert.equal(p.parse("Откривење Јованово 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Откровење Јованово 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Откривење 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Отк 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Otkrivenje 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apokalipsa 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (srp)", () => {
		const samples = [
			"Откривење Јованово 1:1",
			"Откровење Јованово 1:1",
			"Откривење 1:1",
			"Rev 1:1",
			"Отк 1:1",
			"Otkrivenje 1:1",
			"Apokalipsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (srp)", () => {
		assert.equal(p.parse("Молитва Манасијина 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (srp)", () => {
		const samples = [
			"Молитва Манасијина 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (srp)", () => {
		assert.equal(p.parse("Књига Исуса Навина 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Исус Навин 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ис Нав 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ИНав 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Knjiga Isusa Navina 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Isus Navin 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (srp)", () => {
		const samples = [
			"Књига Исуса Навина 1:1",
			"Исус Навин 1:1",
			"Ис Нав 1:1",
			"Josh 1:1",
			"ИНав 1:1",
			"Knjiga Isusa Navina 1:1",
			"Isus Navin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (srp)", () => {
		assert.equal(p.parse("Књига о судијама 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Судија 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Судије 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Суд 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Knjiga o sudijama 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Sudije 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (srp)", () => {
		const samples = [
			"Књига о судијама 1:1",
			"Судија 1:1",
			"Судије 1:1",
			"Judg 1:1",
			"Суд 1:1",
			"Knjiga o sudijama 1:1",
			"Sudije 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (srp)", () => {
		assert.equal(p.parse("Књига о Рути 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рута 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Knjiga o Ruti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruta 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (srp)", () => {
		const samples = [
			"Књига о Рути 1:1",
			"Ruth 1:1",
			"Рута 1:1",
			"Рут 1:1",
			"Knjiga o Ruti 1:1",
			"Ruta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (srp)", () => {
		assert.equal(p.parse("Прва Ездрина 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Прва. Ездрина 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Ездрина 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ездрина 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ездрина 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ездрина 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Јездрина 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Јез 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Прва Јездрина 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Прва. Јездрина 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Јездрина 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Јездрина 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Јездрина 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (srp)", () => {
		const samples = [
			"Прва Ездрина 1:1",
			"Прва. Ездрина 1:1",
			"1 Ездрина 1:1",
			"1. Ездрина 1:1",
			"I Ездрина 1:1",
			"I. Ездрина 1:1",
			"1 Јездрина 1:1",
			"1 Јез 1:1",
			"1Esd 1:1",
			"Прва Јездрина 1:1",
			"Прва. Јездрина 1:1",
			"1. Јездрина 1:1",
			"I Јездрина 1:1",
			"I. Јездрина 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (srp)", () => {
		assert.equal(p.parse("Друга Ездрина 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друга. Ездрина 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ездрина 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ездрина 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ездрина 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ездрина 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Јездрина 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Јез 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друга Јездрина 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Друга. Јездрина 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Јездрина 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Јездрина 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Јездрина 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (srp)", () => {
		const samples = [
			"Друга Ездрина 1:1",
			"Друга. Ездрина 1:1",
			"2 Ездрина 1:1",
			"2. Ездрина 1:1",
			"II Ездрина 1:1",
			"II. Ездрина 1:1",
			"2 Јездрина 1:1",
			"2 Јез 1:1",
			"2Esd 1:1",
			"Друга Јездрина 1:1",
			"Друга. Јездрина 1:1",
			"2. Јездрина 1:1",
			"II Јездрина 1:1",
			"II. Јездрина 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (srp)", () => {
		assert.equal(p.parse("Јездрина 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Јездра 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езрина 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Језд 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езр 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езра 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Jezdrina 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (srp)", () => {
		const samples = [
			"Јездрина 1:1",
			"Јездра 1:1",
			"Езрина 1:1",
			"Ezra 1:1",
			"Језд 1:1",
			"Езр 1:1",
			"Езра 1:1",
			"Jezdrina 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (srp)", () => {
		assert.equal(p.parse("Књига пророка Исаије 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Исаија 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Иса 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ис 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Knjiga proroka Isaije 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaija 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (srp)", () => {
		const samples = [
			"Књига пророка Исаије 1:1",
			"Исаија 1:1",
			"Isa 1:1",
			"Иса 1:1",
			"Ис 1:1",
			"Knjiga proroka Isaije 1:1",
			"Isaija 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (srp)", () => {
		assert.equal(p.parse("Прва Књига Самуилова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Прва Самуилова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Прва Сам 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Прва. Књига Самуилова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Прва. Самуилова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Прва. Сам 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Књига Самуилова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Самуилова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Сам 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Књига Самуилова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Самуилова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Сам 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Књига Самуилова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Самуилова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Сам 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Књига Самуилова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Самуилова 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Сам 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Прва краљевима 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Прва. краљевима 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 краљевима 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. краљевима 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I краљевима 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. краљевима 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Самуило 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Knjiga Samuilova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelova 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (srp)", () => {
		const samples = [
			"Прва Књига Самуилова 1:1",
			"Прва Самуилова 1:1",
			"Прва Сам 1:1",
			"Прва. Књига Самуилова 1:1",
			"Прва. Самуилова 1:1",
			"Прва. Сам 1:1",
			"1 Књига Самуилова 1:1",
			"1 Самуилова 1:1",
			"1 Сам 1:1",
			"1. Књига Самуилова 1:1",
			"1. Самуилова 1:1",
			"1. Сам 1:1",
			"I Књига Самуилова 1:1",
			"I Самуилова 1:1",
			"I Сам 1:1",
			"I. Књига Самуилова 1:1",
			"I. Самуилова 1:1",
			"I. Сам 1:1",
			"Прва краљевима 1:1",
			"Прва. краљевима 1:1",
			"1 краљевима 1:1",
			"1. краљевима 1:1",
			"I краљевима 1:1",
			"I. краљевима 1:1",
			"1Sam 1:1",
			"1. Самуило 1:1",
			"1. Knjiga Samuilova 1:1",
			"1. Samuelova 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (srp)", () => {
		assert.equal(p.parse("Друга Књига Самуилова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга Самуилова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга Сам 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга. Књига Самуилова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга. Самуилова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга. Сам 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Књига Самуилова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Самуилова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Сам 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Књига Самуилова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Самуилова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Сам 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Књига Самуилова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Самуилова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Сам 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Књига Самуилова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Самуилова 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Сам 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга краљевима 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Друга. краљевима 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 краљевима 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. краљевима 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II краљевима 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. краљевима 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Самуило 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Knjiga Samuilova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelova 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (srp)", () => {
		const samples = [
			"Друга Књига Самуилова 1:1",
			"Друга Самуилова 1:1",
			"Друга Сам 1:1",
			"Друга. Књига Самуилова 1:1",
			"Друга. Самуилова 1:1",
			"Друга. Сам 1:1",
			"2 Књига Самуилова 1:1",
			"2 Самуилова 1:1",
			"2 Сам 1:1",
			"2. Књига Самуилова 1:1",
			"2. Самуилова 1:1",
			"2. Сам 1:1",
			"II Књига Самуилова 1:1",
			"II Самуилова 1:1",
			"II Сам 1:1",
			"II. Књига Самуилова 1:1",
			"II. Самуилова 1:1",
			"II. Сам 1:1",
			"Друга краљевима 1:1",
			"Друга. краљевима 1:1",
			"2 краљевима 1:1",
			"2. краљевима 1:1",
			"II краљевима 1:1",
			"II. краљевима 1:1",
			"2Sam 1:1",
			"2. Самуило 1:1",
			"2. Knjiga Samuilova 1:1",
			"2. Samuelova 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (srp)", () => {
		assert.equal(p.parse("Трећом краљевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трећом. краљевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трећа краљевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трећа. краљевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 краљевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. краљевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III краљевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III. краљевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Прва Књига о царевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Прва о царевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Прва краљева 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Прва Царева 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Прва Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Прва. Књига о царевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Прва. о царевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Прва. краљева 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Прва. Царева 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Прва. Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Књига о царевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 о царевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 краљева 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Царева 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Књига о царевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. о царевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. краљева 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Царева 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Књига о царевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I о царевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I краљева 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Царева 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Књига о царевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. о царевима 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. краљева 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Царева 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Цар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трећом краљевства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трећом. краљевства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трећа краљевства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Трећа. краљевства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 краљевства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. краљевства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III краљевства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III. краљевства 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Цареви 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Knjiga o carevima 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kraljevima 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (srp)", () => {
		const samples = [
			"Трећом краљевима 1:1",
			"Трећом. краљевима 1:1",
			"Трећа краљевима 1:1",
			"Трећа. краљевима 1:1",
			"3 краљевима 1:1",
			"3. краљевима 1:1",
			"III краљевима 1:1",
			"III. краљевима 1:1",
			"Прва Књига о царевима 1:1",
			"Прва о царевима 1:1",
			"Прва краљева 1:1",
			"Прва Царева 1:1",
			"Прва Цар 1:1",
			"Прва. Књига о царевима 1:1",
			"Прва. о царевима 1:1",
			"Прва. краљева 1:1",
			"Прва. Царева 1:1",
			"Прва. Цар 1:1",
			"1 Књига о царевима 1:1",
			"1 о царевима 1:1",
			"1 краљева 1:1",
			"1 Царева 1:1",
			"1 Цар 1:1",
			"1. Књига о царевима 1:1",
			"1. о царевима 1:1",
			"1. краљева 1:1",
			"1. Царева 1:1",
			"1. Цар 1:1",
			"I Књига о царевима 1:1",
			"I о царевима 1:1",
			"I краљева 1:1",
			"I Царева 1:1",
			"I Цар 1:1",
			"I. Књига о царевима 1:1",
			"I. о царевима 1:1",
			"I. краљева 1:1",
			"I. Царева 1:1",
			"I. Цар 1:1",
			"Трећом краљевства 1:1",
			"Трећом. краљевства 1:1",
			"Трећа краљевства 1:1",
			"Трећа. краљевства 1:1",
			"3 краљевства 1:1",
			"3. краљевства 1:1",
			"III краљевства 1:1",
			"III. краљевства 1:1",
			"1Kgs 1:1",
			"1. Цареви 1:1",
			"1. Knjiga o carevima 1:1",
			"1. Kraljevima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (srp)", () => {
		assert.equal(p.parse("Четврта краљевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четврта. краљевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 краљевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. краљевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV краљевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV. краљевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга Књига о царевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга о царевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга краљева 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга Царева 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга. Књига о царевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга. о царевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга. краљева 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга. Царева 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Друга. Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Књига о царевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 о царевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 краљева 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Царева 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Књига о царевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. о царевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. краљева 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Царева 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Књига о царевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II о царевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II краљева 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Царева 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Књига о царевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. о царевима 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. краљева 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Царева 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Цар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четврта краљевства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Четврта. краљевства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 краљевства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. краљевства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV краљевства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV. краљевства 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Цареви 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Knjiga o carevima 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kraljevima 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (srp)", () => {
		const samples = [
			"Четврта краљевима 1:1",
			"Четврта. краљевима 1:1",
			"4 краљевима 1:1",
			"4. краљевима 1:1",
			"IV краљевима 1:1",
			"IV. краљевима 1:1",
			"Друга Књига о царевима 1:1",
			"Друга о царевима 1:1",
			"Друга краљева 1:1",
			"Друга Царева 1:1",
			"Друга Цар 1:1",
			"Друга. Књига о царевима 1:1",
			"Друга. о царевима 1:1",
			"Друга. краљева 1:1",
			"Друга. Царева 1:1",
			"Друга. Цар 1:1",
			"2 Књига о царевима 1:1",
			"2 о царевима 1:1",
			"2 краљева 1:1",
			"2 Царева 1:1",
			"2 Цар 1:1",
			"2. Књига о царевима 1:1",
			"2. о царевима 1:1",
			"2. краљева 1:1",
			"2. Царева 1:1",
			"2. Цар 1:1",
			"II Књига о царевима 1:1",
			"II о царевима 1:1",
			"II краљева 1:1",
			"II Царева 1:1",
			"II Цар 1:1",
			"II. Књига о царевима 1:1",
			"II. о царевима 1:1",
			"II. краљева 1:1",
			"II. Царева 1:1",
			"II. Цар 1:1",
			"Четврта краљевства 1:1",
			"Четврта. краљевства 1:1",
			"4 краљевства 1:1",
			"4. краљевства 1:1",
			"IV краљевства 1:1",
			"IV. краљевства 1:1",
			"2Kgs 1:1",
			"2. Цареви 1:1",
			"2. Knjiga o carevima 1:1",
			"2. Kraljevima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (srp)", () => {
		assert.equal(p.parse("Прва Књига дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Прва Паралипоменону 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Прва дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Прва хроника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Прва Днв 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Прва Дн 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Прва. Књига дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Прва. Паралипоменону 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Прва. дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Прва. хроника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Прва. Днв 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Прва. Дн 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Књига дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Паралипоменону 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 хроника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Днв 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Дн 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Књига дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Паралипоменону 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. хроника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Днв 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Дн 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Књига дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Паралипоменону 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I хроника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Днв 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Дн 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Књига дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Паралипоменону 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. хроника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Днв 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Дн 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Дневника 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 хрон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Летописи 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Knjiga dnevnika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Dnevnika 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (srp)", () => {
		const samples = [
			"Прва Књига дневника 1:1",
			"Прва Паралипоменону 1:1",
			"Прва дневника 1:1",
			"Прва хроника 1:1",
			"Прва Днв 1:1",
			"Прва Дн 1:1",
			"Прва. Књига дневника 1:1",
			"Прва. Паралипоменону 1:1",
			"Прва. дневника 1:1",
			"Прва. хроника 1:1",
			"Прва. Днв 1:1",
			"Прва. Дн 1:1",
			"1 Књига дневника 1:1",
			"1 Паралипоменону 1:1",
			"1 дневника 1:1",
			"1 хроника 1:1",
			"1 Днв 1:1",
			"1 Дн 1:1",
			"1. Књига дневника 1:1",
			"1. Паралипоменону 1:1",
			"1. дневника 1:1",
			"1. хроника 1:1",
			"1. Днв 1:1",
			"1. Дн 1:1",
			"I Књига дневника 1:1",
			"I Паралипоменону 1:1",
			"I дневника 1:1",
			"I хроника 1:1",
			"I Днв 1:1",
			"I Дн 1:1",
			"I. Књига дневника 1:1",
			"I. Паралипоменону 1:1",
			"I. дневника 1:1",
			"I. хроника 1:1",
			"I. Днв 1:1",
			"I. Дн 1:1",
			"1 Дневника 1:1",
			"1 хрон 1:1",
			"1Chr 1:1",
			"1. Летописи 1:1",
			"1. Knjiga dnevnika 1:1",
			"1. Dnevnika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (srp)", () => {
		assert.equal(p.parse("Друга Књига дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга Паралипоменону 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга хроника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга Днв 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга Дн 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. Књига дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. Паралипоменону 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. хроника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. Днв 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Друга. Дн 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Књига дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Паралипоменону 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 хроника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Днв 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Дн 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Књига дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Паралипоменону 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. хроника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Днв 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Дн 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Књига дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Паралипоменону 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II хроника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Днв 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Дн 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Књига дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Паралипоменону 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. хроника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Днв 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Дн 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Дневника 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 хрон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Летописи 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Knjiga dnevnika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Dnevnika 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (srp)", () => {
		const samples = [
			"Друга Књига дневника 1:1",
			"Друга Паралипоменону 1:1",
			"Друга дневника 1:1",
			"Друга хроника 1:1",
			"Друга Днв 1:1",
			"Друга Дн 1:1",
			"Друга. Књига дневника 1:1",
			"Друга. Паралипоменону 1:1",
			"Друга. дневника 1:1",
			"Друга. хроника 1:1",
			"Друга. Днв 1:1",
			"Друга. Дн 1:1",
			"2 Књига дневника 1:1",
			"2 Паралипоменону 1:1",
			"2 дневника 1:1",
			"2 хроника 1:1",
			"2 Днв 1:1",
			"2 Дн 1:1",
			"2. Књига дневника 1:1",
			"2. Паралипоменону 1:1",
			"2. дневника 1:1",
			"2. хроника 1:1",
			"2. Днв 1:1",
			"2. Дн 1:1",
			"II Књига дневника 1:1",
			"II Паралипоменону 1:1",
			"II дневника 1:1",
			"II хроника 1:1",
			"II Днв 1:1",
			"II Дн 1:1",
			"II. Књига дневника 1:1",
			"II. Паралипоменону 1:1",
			"II. дневника 1:1",
			"II. хроника 1:1",
			"II. Днв 1:1",
			"II. Дн 1:1",
			"2 Дневника 1:1",
			"2 хрон 1:1",
			"2Chr 1:1",
			"2. Летописи 1:1",
			"2. Knjiga dnevnika 1:1",
			"2. Dnevnika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (srp)", () => {
		assert.equal(p.parse("Књига Немијина 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Немија 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нем 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Knjiga Nemijina 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemija 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (srp)", () => {
		const samples = [
			"Књига Немијина 1:1",
			"Немија 1:1",
			"Neh 1:1",
			"Нем 1:1",
			"Knjiga Nemijina 1:1",
			"Nehemija 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (srp)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (srp)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (srp)", () => {
		assert.equal(p.parse("Књига о Јестири 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Јестира 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Естер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Јест 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Јес 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Knjiga o Jestiri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Jestira 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (srp)", () => {
		const samples = [
			"Књига о Јестири 1:1",
			"Јестира 1:1",
			"Естер 1:1",
			"Esth 1:1",
			"Јест 1:1",
			"Јес 1:1",
			"Knjiga o Jestiri 1:1",
			"Jestira 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (srp)", () => {
		assert.equal(p.parse("Књига о Јову 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Јов 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Knjiga o Jovu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jov 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (srp)", () => {
		const samples = [
			"Књига о Јову 1:1",
			"Job 1:1",
			"Јов 1:1",
			"Knjiga o Jovu 1:1",
			"Jov 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (srp)", () => {
		assert.equal(p.parse("Psalam 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалми Давидови 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалам 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалми 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Пс 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (srp)", () => {
		const samples = [
			"Psalam 1:1",
			"Psalmi 1:1",
			"Псалми Давидови 1:1",
			"Псалам 1:1",
			"Псалми 1:1",
			"Ps 1:1",
			"Пс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (srp)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (srp)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (srp)", () => {
		assert.equal(p.parse("Приче Соломонове 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Приче Соломунове 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Изреке 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("При 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Пр 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Пословице 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Priče Solomonove 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Poslovice 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (srp)", () => {
		const samples = [
			"Приче Соломонове 1:1",
			"Приче Соломунове 1:1",
			"Изреке 1:1",
			"Prov 1:1",
			"При 1:1",
			"Пр 1:1",
			"Пословице 1:1",
			"Priče Solomonove 1:1",
			"Poslovice 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (srp)", () => {
		assert.equal(p.parse("Књига проповедникова 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Проповедник 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Проп 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Про 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Knjiga propovednikova 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Propovednik 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (srp)", () => {
		const samples = [
			"Књига проповедникова 1:1",
			"Проповедник 1:1",
			"Eccl 1:1",
			"Проп 1:1",
			"Про 1:1",
			"Knjiga propovednikova 1:1",
			"Propovednik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (srp)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (srp)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (srp)", () => {
		assert.equal(p.parse("Песма над песмама 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Песма Соломонова 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Пес 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Пнп 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Pesma nad pesmama 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (srp)", () => {
		const samples = [
			"Песма над песмама 1:1",
			"Песма Соломонова 1:1",
			"Song 1:1",
			"Пес 1:1",
			"Пнп 1:1",
			"Pesma nad pesmama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (srp)", () => {
		assert.equal(p.parse("Књига пророка Јеремије 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Јеремија 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Јер 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Knjiga proroka Jeremije 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremija 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (srp)", () => {
		const samples = [
			"Књига пророка Јеремије 1:1",
			"Јеремија 1:1",
			"Jer 1:1",
			"Јер 1:1",
			"Knjiga proroka Jeremije 1:1",
			"Jeremija 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (srp)", () => {
		assert.equal(p.parse("Књига пророка Језекиља 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Језекиљ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Јез 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Knjiga proroka Jezekilja 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Jezekilj 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (srp)", () => {
		const samples = [
			"Књига пророка Језекиља 1:1",
			"Језекиљ 1:1",
			"Ezek 1:1",
			"Јез 1:1",
			"Knjiga proroka Jezekilja 1:1",
			"Jezekilj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (srp)", () => {
		assert.equal(p.parse("Књига пророка Данила 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Данило 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Knjiga proroka Danila 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danilo 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (srp)", () => {
		const samples = [
			"Књига пророка Данила 1:1",
			"Данило 1:1",
			"Dan 1:1",
			"Дан 1:1",
			"Knjiga proroka Danila 1:1",
			"Danilo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (srp)", () => {
		assert.equal(p.parse("Књига пророка Осије 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Осија 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Хошеа 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ос 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Knjiga proroka Osije 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Osija 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (srp)", () => {
		const samples = [
			"Књига пророка Осије 1:1",
			"Осија 1:1",
			"Хошеа 1:1",
			"Hos 1:1",
			"Ос 1:1",
			"Knjiga proroka Osije 1:1",
			"Osija 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (srp)", () => {
		assert.equal(p.parse("Књига пророка Јоила 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Јоил 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Јоиљ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Јл 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Knjiga proroka Joila 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joil 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (srp)", () => {
		const samples = [
			"Књига пророка Јоила 1:1",
			"Joel 1:1",
			"Јоил 1:1",
			"Јоиљ 1:1",
			"Јл 1:1",
			"Knjiga proroka Joila 1:1",
			"Joil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (srp)", () => {
		assert.equal(p.parse("Књига пророка Амоса 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ам 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Knjiga proroka Amosa 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (srp)", () => {
		const samples = [
			"Књига пророка Амоса 1:1",
			"Amos 1:1",
			"Амос 1:1",
			"Ам 1:1",
			"Knjiga proroka Amosa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (srp)", () => {
		assert.equal(p.parse("Књига пророка Авдије 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авдија 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авдије 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авд 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Knjiga proroka Avdije 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ovadija 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (srp)", () => {
		const samples = [
			"Књига пророка Авдије 1:1",
			"Авдија 1:1",
			"Авдије 1:1",
			"Obad 1:1",
			"Авд 1:1",
			"Knjiga proroka Avdije 1:1",
			"Ovadija 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (srp)", () => {
		assert.equal(p.parse("Књига пророка Јоне 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Јона 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Јон 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Knjiga proroka Jone 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (srp)", () => {
		const samples = [
			"Књига пророка Јоне 1:1",
			"Jonah 1:1",
			"Јона 1:1",
			"Јон 1:1",
			"Knjiga proroka Jone 1:1",
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (srp)", () => {
		assert.equal(p.parse("Књига пророка Михеја 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Михеј 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мих 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Knjiga proroka Miheja 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mihej 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (srp)", () => {
		const samples = [
			"Књига пророка Михеја 1:1",
			"Михеј 1:1",
			"Mic 1:1",
			"Мих 1:1",
			"Knjiga proroka Miheja 1:1",
			"Mihej 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (srp)", () => {
		assert.equal(p.parse("Књига пророка Наума 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Наум 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Нм 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Knjiga proroka Nauma 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (srp)", () => {
		const samples = [
			"Књига пророка Наума 1:1",
			"Наум 1:1",
			"Nah 1:1",
			"Нм 1:1",
			"Knjiga proroka Nauma 1:1",
			"Naum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (srp)", () => {
		assert.equal(p.parse("Књига пророка Авакума 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авакум 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ав 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Knjiga proroka Avakuma 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Avakum 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (srp)", () => {
		const samples = [
			"Књига пророка Авакума 1:1",
			"Авакум 1:1",
			"Hab 1:1",
			"Ав 1:1",
			"Knjiga proroka Avakuma 1:1",
			"Avakum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (srp)", () => {
		assert.equal(p.parse("Књига пророка Софоније 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Софонија 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Софоније 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Соф 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Knjiga proroka Sofonije 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofonija 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (srp)", () => {
		const samples = [
			"Књига пророка Софоније 1:1",
			"Софонија 1:1",
			"Софоније 1:1",
			"Zeph 1:1",
			"Соф 1:1",
			"Knjiga proroka Sofonije 1:1",
			"Sofonija 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (srp)", () => {
		assert.equal(p.parse("Књига пророка Агеја 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Агеј 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Аг 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Knjiga proroka Ageja 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Agej 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (srp)", () => {
		const samples = [
			"Књига пророка Агеја 1:1",
			"Агеј 1:1",
			"Hag 1:1",
			"Аг 1:1",
			"Knjiga proroka Ageja 1:1",
			"Agej 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (srp)", () => {
		assert.equal(p.parse("Књига пророка Захарије 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Захарија 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зах 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Knjiga proroka Zaharije 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaharija 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (srp)", () => {
		const samples = [
			"Књига пророка Захарије 1:1",
			"Захарија 1:1",
			"Zech 1:1",
			"Зах 1:1",
			"Knjiga proroka Zaharije 1:1",
			"Zaharija 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (srp)", () => {
		assert.equal(p.parse("Књига пророка Малахије 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малахија 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Knjiga proroka Malahije 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malahija 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (srp)", () => {
		const samples = [
			"Књига пророка Малахије 1:1",
			"Малахија 1:1",
			"Mal 1:1",
			"Мал 1:1",
			"Knjiga proroka Malahije 1:1",
			"Malahija 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (srp)", () => {
		assert.equal(p.parse("Јеванђеље по Матеју 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Еванђеље по Матеју 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матеја 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матеј 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мт 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matej 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateju 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (srp)", () => {
		const samples = [
			"Јеванђеље по Матеју 1:1",
			"Еванђеље по Матеју 1:1",
			"Матеја 1:1",
			"Матеј 1:1",
			"Matt 1:1",
			"Мт 1:1",
			"Matej 1:1",
			"Mateju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (srp)", () => {
		assert.equal(p.parse("Прва Макабејаца 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Прва Макавејска 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Прва Макавеја 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Прва. Макабејаца 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Прва. Макавејска 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Прва. Макавеја 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Макабејаца 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Макавејска 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Макавеја 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Макабејаца 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Макавејска 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Макавеја 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Макабејаца 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Макавејска 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Макавеја 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Макабејаца 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Макавејска 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Макавеја 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Мк 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (srp)", () => {
		const samples = [
			"Прва Макабејаца 1:1",
			"Прва Макавејска 1:1",
			"Прва Макавеја 1:1",
			"Прва. Макабејаца 1:1",
			"Прва. Макавејска 1:1",
			"Прва. Макавеја 1:1",
			"1 Макабејаца 1:1",
			"1 Макавејска 1:1",
			"1 Макавеја 1:1",
			"1. Макабејаца 1:1",
			"1. Макавејска 1:1",
			"1. Макавеја 1:1",
			"I Макабејаца 1:1",
			"I Макавејска 1:1",
			"I Макавеја 1:1",
			"I. Макабејаца 1:1",
			"I. Макавејска 1:1",
			"I. Макавеја 1:1",
			"1Macc 1:1",
			"1 Мк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (srp)", () => {
		assert.equal(p.parse("Друга Макабејаца 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Друга Макавејска 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Друга Макавеја 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Друга. Макабејаца 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Друга. Макавејска 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Друга. Макавеја 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Макабејаца 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Макавејска 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Макавеја 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Макабејаца 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Макавејска 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Макавеја 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Макабејаца 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Макавејска 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Макавеја 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Макабејаца 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Макавејска 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Макавеја 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Мк 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (srp)", () => {
		const samples = [
			"Друга Макабејаца 1:1",
			"Друга Макавејска 1:1",
			"Друга Макавеја 1:1",
			"Друга. Макабејаца 1:1",
			"Друга. Макавејска 1:1",
			"Друга. Макавеја 1:1",
			"2 Макабејаца 1:1",
			"2 Макавејска 1:1",
			"2 Макавеја 1:1",
			"2. Макабејаца 1:1",
			"2. Макавејска 1:1",
			"2. Макавеја 1:1",
			"II Макабејаца 1:1",
			"II Макавејска 1:1",
			"II Макавеја 1:1",
			"II. Макабејаца 1:1",
			"II. Макавејска 1:1",
			"II. Макавеја 1:1",
			"2Macc 1:1",
			"2 Мк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (srp)", () => {
		assert.equal(p.parse("Трећом Макабејаца 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трећом Макавејска 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трећом Макавеја 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трећом. Макабејаца 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трећом. Макавејска 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трећом. Макавеја 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трећа Макабејаца 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трећа Макавејска 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трећа Макавеја 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трећа. Макабејаца 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трећа. Макавејска 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Трећа. Макавеја 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Макабејаца 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Макавејска 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Макавеја 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Макабејаца 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Макавејска 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Макавеја 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Макабејаца 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Макавејска 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Макавеја 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Макабејаца 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Макавејска 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Макавеја 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Мк 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (srp)", () => {
		const samples = [
			"Трећом Макабејаца 1:1",
			"Трећом Макавејска 1:1",
			"Трећом Макавеја 1:1",
			"Трећом. Макабејаца 1:1",
			"Трећом. Макавејска 1:1",
			"Трећом. Макавеја 1:1",
			"Трећа Макабејаца 1:1",
			"Трећа Макавејска 1:1",
			"Трећа Макавеја 1:1",
			"Трећа. Макабејаца 1:1",
			"Трећа. Макавејска 1:1",
			"Трећа. Макавеја 1:1",
			"3 Макабејаца 1:1",
			"3 Макавејска 1:1",
			"3 Макавеја 1:1",
			"3. Макабејаца 1:1",
			"3. Макавејска 1:1",
			"3. Макавеја 1:1",
			"III Макабејаца 1:1",
			"III Макавејска 1:1",
			"III Макавеја 1:1",
			"III. Макабејаца 1:1",
			"III. Макавејска 1:1",
			"III. Макавеја 1:1",
			"3Macc 1:1",
			"3 Мк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (srp)", () => {
		assert.equal(p.parse("Четврта Макабејаца 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Четврта Макавејска 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Четврта Макавеја 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Четврта. Макабејаца 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Четврта. Макавејска 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Четврта. Макавеја 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Макабејаца 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Макавејска 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Макавеја 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Макабејаца 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Макавејска 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Макавеја 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Макабејаца 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Макавејска 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Макавеја 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Макабејаца 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Макавејска 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Макавеја 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Мк 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (srp)", () => {
		const samples = [
			"Четврта Макабејаца 1:1",
			"Четврта Макавејска 1:1",
			"Четврта Макавеја 1:1",
			"Четврта. Макабејаца 1:1",
			"Четврта. Макавејска 1:1",
			"Четврта. Макавеја 1:1",
			"4 Макабејаца 1:1",
			"4 Макавејска 1:1",
			"4 Макавеја 1:1",
			"4. Макабејаца 1:1",
			"4. Макавејска 1:1",
			"4. Макавеја 1:1",
			"IV Макабејаца 1:1",
			"IV Макавејска 1:1",
			"IV Макавеја 1:1",
			"IV. Макабејаца 1:1",
			"IV. Макавејска 1:1",
			"IV. Макавеја 1:1",
			"4Macc 1:1",
			"4 Мк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (srp)", () => {
		assert.equal(p.parse("Јеванђеље по Марку 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Еванђеље по Марку 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Маркo 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марко 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marku 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (srp)", () => {
		const samples = [
			"Јеванђеље по Марку 1:1",
			"Еванђеље по Марку 1:1",
			"Маркo 1:1",
			"Марко 1:1",
			"Mark 1:1",
			"Мк 1:1",
			"Marko 1:1",
			"Marku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (srp)", () => {
		assert.equal(p.parse("Јеванђеље по Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Еванђеље по Луки 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лукa 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luki 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (srp)", () => {
		const samples = [
			"Јеванђеље по Луки 1:1",
			"Еванђеље по Луки 1:1",
			"Luke 1:1",
			"Лукa 1:1",
			"Лука 1:1",
			"Лк 1:1",
			"Luka 1:1",
			"Luki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (srp)", () => {
		assert.equal(p.parse("Прва посланица Јованова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Прва Јованова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Прва. посланица Јованова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Прва. Јованова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 посланица Јованова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Јованова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. посланица Јованова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Јованова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I посланица Јованова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Јованова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. посланица Јованова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Јованова 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Јн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Прва Јн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Прва. Јн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Јн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Јн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Јн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jovanova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jovanova 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (srp)", () => {
		const samples = [
			"Прва посланица Јованова 1:1",
			"Прва Јованова 1:1",
			"Прва. посланица Јованова 1:1",
			"Прва. Јованова 1:1",
			"1 посланица Јованова 1:1",
			"1 Јованова 1:1",
			"1. посланица Јованова 1:1",
			"1. Јованова 1:1",
			"I посланица Јованова 1:1",
			"I Јованова 1:1",
			"I. посланица Јованова 1:1",
			"I. Јованова 1:1",
			"1John 1:1",
			"1 Јн 1:1",
			"Прва Јн 1:1",
			"Прва. Јн 1:1",
			"1. Јн 1:1",
			"I Јн 1:1",
			"I. Јн 1:1",
			"1. Jovanova 1:1",
			"1 Jovanova 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (srp)", () => {
		assert.equal(p.parse("Друга посланица Јованова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга Јованова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга. посланица Јованова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга. Јованова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 посланица Јованова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Јованова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. посланица Јованова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Јованова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II посланица Јованова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Јованова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. посланица Јованова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Јованова 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Јн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга Јн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Друга. Јн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Јн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Јн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Јн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jovanova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jovanova 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (srp)", () => {
		const samples = [
			"Друга посланица Јованова 1:1",
			"Друга Јованова 1:1",
			"Друга. посланица Јованова 1:1",
			"Друга. Јованова 1:1",
			"2 посланица Јованова 1:1",
			"2 Јованова 1:1",
			"2. посланица Јованова 1:1",
			"2. Јованова 1:1",
			"II посланица Јованова 1:1",
			"II Јованова 1:1",
			"II. посланица Јованова 1:1",
			"II. Јованова 1:1",
			"2John 1:1",
			"2 Јн 1:1",
			"Друга Јн 1:1",
			"Друга. Јн 1:1",
			"2. Јн 1:1",
			"II Јн 1:1",
			"II. Јн 1:1",
			"2. Jovanova 1:1",
			"2 Jovanova 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (srp)", () => {
		assert.equal(p.parse("Трећом посланица Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трећом Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трећом. посланица Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трећом. Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трећа посланица Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трећа Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трећа. посланица Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трећа. Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 посланица Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. посланица Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III посланица Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. посланица Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Јованова 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Јн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трећом Јн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трећом. Јн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трећа Јн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Трећа. Јн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Јн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Јн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Јн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jovanova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jovanova 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (srp)", () => {
		const samples = [
			"Трећом посланица Јованова 1:1",
			"Трећом Јованова 1:1",
			"Трећом. посланица Јованова 1:1",
			"Трећом. Јованова 1:1",
			"Трећа посланица Јованова 1:1",
			"Трећа Јованова 1:1",
			"Трећа. посланица Јованова 1:1",
			"Трећа. Јованова 1:1",
			"3 посланица Јованова 1:1",
			"3 Јованова 1:1",
			"3. посланица Јованова 1:1",
			"3. Јованова 1:1",
			"III посланица Јованова 1:1",
			"III Јованова 1:1",
			"III. посланица Јованова 1:1",
			"III. Јованова 1:1",
			"3John 1:1",
			"3 Јн 1:1",
			"Трећом Јн 1:1",
			"Трећом. Јн 1:1",
			"Трећа Јн 1:1",
			"Трећа. Јн 1:1",
			"3. Јн 1:1",
			"III Јн 1:1",
			"III. Јн 1:1",
			"3. Jovanova 1:1",
			"3 Jovanova 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (srp)", () => {
		assert.equal(p.parse("Јн 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jovan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jovanu 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Јеванђеље по Јовану 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Еванђеље по Јовану 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Јован 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Јвн 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (srp)", () => {
		const samples = [
			"Јн 1:1",
			"Jovan 1:1",
			"Jovanu 1:1",
			"Јеванђеље по Јовану 1:1",
			"Еванђеље по Јовану 1:1",
			"Јован 1:1",
			"John 1:1",
			"Јвн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (srp)", () => {
		assert.equal(p.parse("Дела Апостолска 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Дела 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Дап 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Dela apostolska 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (srp)", () => {
		const samples = [
			"Дела Апостолска 1:1",
			"Acts 1:1",
			"Дела 1:1",
			"Дап 1:1",
			"Dela apostolska 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (srp)", () => {
		assert.equal(p.parse("Посланица Римљанима 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Римљанима 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rimljanima 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (srp)", () => {
		const samples = [
			"Посланица Римљанима 1:1",
			"Римљанима 1:1",
			"Rom 1:1",
			"Рим 1:1",
			"Rimljanima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (srp)", () => {
		assert.equal(p.parse("Прва посланица Коринћанима 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Прва Коринћанима 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Прва Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Прва. посланица Коринћанима 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Прва. Коринћанима 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Прва. Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 посланица Коринћанима 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринћанима 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. посланица Коринћанима 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринћанима 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I посланица Коринћанима 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Коринћанима 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. посланица Коринћанима 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Коринћанима 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinćanima 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinæanima 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Прва Корићанима 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (srp)", () => {
		const samples = [
			"Прва посланица Коринћанима 1:1",
			"Прва Коринћанима 1:1",
			"Прва Кор 1:1",
			"Прва. посланица Коринћанима 1:1",
			"Прва. Коринћанима 1:1",
			"Прва. Кор 1:1",
			"1 посланица Коринћанима 1:1",
			"1 Коринћанима 1:1",
			"1 Кор 1:1",
			"1. посланица Коринћанима 1:1",
			"1. Коринћанима 1:1",
			"1. Кор 1:1",
			"I посланица Коринћанима 1:1",
			"I Коринћанима 1:1",
			"I Кор 1:1",
			"I. посланица Коринћанима 1:1",
			"I. Коринћанима 1:1",
			"I. Кор 1:1",
			"1Cor 1:1",
			"1. Korinćanima 1:1",
			"1 Korinæanima 1:1",
			"Прва Корићанима 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (srp)", () => {
		assert.equal(p.parse("Друга посланица Коринћанима 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга Коринћанима 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга. посланица Коринћанима 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга. Коринћанима 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга. Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 посланица Коринћанима 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринћанима 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. посланица Коринћанима 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринћанима 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II посланица Коринћанима 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Коринћанима 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. посланица Коринћанима 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Коринћанима 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinćanima 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinæanima 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Друга Корићанима 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (srp)", () => {
		const samples = [
			"Друга посланица Коринћанима 1:1",
			"Друга Коринћанима 1:1",
			"Друга Кор 1:1",
			"Друга. посланица Коринћанима 1:1",
			"Друга. Коринћанима 1:1",
			"Друга. Кор 1:1",
			"2 посланица Коринћанима 1:1",
			"2 Коринћанима 1:1",
			"2 Кор 1:1",
			"2. посланица Коринћанима 1:1",
			"2. Коринћанима 1:1",
			"2. Кор 1:1",
			"II посланица Коринћанима 1:1",
			"II Коринћанима 1:1",
			"II Кор 1:1",
			"II. посланица Коринћанима 1:1",
			"II. Коринћанима 1:1",
			"II. Кор 1:1",
			"2Cor 1:1",
			"2. Korinćanima 1:1",
			"2 Korinæanima 1:1",
			"Друга Корићанима 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (srp)", () => {
		assert.equal(p.parse("Посланица Галаћанима 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Посланица Галатима 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галаћанима 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галатима 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatima 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaæanima 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (srp)", () => {
		const samples = [
			"Посланица Галаћанима 1:1",
			"Посланица Галатима 1:1",
			"Галаћанима 1:1",
			"Галатима 1:1",
			"Gal 1:1",
			"Гал 1:1",
			"Galatima 1:1",
			"Galaæanima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (srp)", () => {
		assert.equal(p.parse("Посланица Ефесцима 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ефесцима 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Еф 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efescima 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efežanima 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (srp)", () => {
		const samples = [
			"Посланица Ефесцима 1:1",
			"Ефесцима 1:1",
			"Eph 1:1",
			"Еф 1:1",
			"Efescima 1:1",
			"Efežanima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (srp)", () => {
		assert.equal(p.parse("Посланица Филипљанима 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филипљанима 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipljanima 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (srp)", () => {
		const samples = [
			"Посланица Филипљанима 1:1",
			"Филипљанима 1:1",
			"Phil 1:1",
			"Флп 1:1",
			"Filipljanima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (srp)", () => {
		assert.equal(p.parse("Посланица Колошанима 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колошанима 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kološanima 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (srp)", () => {
		const samples = [
			"Посланица Колошанима 1:1",
			"Колошанима 1:1",
			"Col 1:1",
			"Кол 1:1",
			"Kološanima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (srp)", () => {
		assert.equal(p.parse("Прва посланица Солуњанима 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Прва Солуњанима 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Прва Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Прва. посланица Солуњанима 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Прва. Солуњанима 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Прва. Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 посланица Солуњанима 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Солуњанима 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. посланица Солуњанима 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Солуњанима 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I посланица Солуњанима 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Солуњанима 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. посланица Солуњанима 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Солуњанима 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Сол 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Solunjanima 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Solunjanima 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (srp)", () => {
		const samples = [
			"Прва посланица Солуњанима 1:1",
			"Прва Солуњанима 1:1",
			"Прва Сол 1:1",
			"Прва. посланица Солуњанима 1:1",
			"Прва. Солуњанима 1:1",
			"Прва. Сол 1:1",
			"1 посланица Солуњанима 1:1",
			"1 Солуњанима 1:1",
			"1 Сол 1:1",
			"1. посланица Солуњанима 1:1",
			"1. Солуњанима 1:1",
			"1. Сол 1:1",
			"I посланица Солуњанима 1:1",
			"I Солуњанима 1:1",
			"I Сол 1:1",
			"I. посланица Солуњанима 1:1",
			"I. Солуњанима 1:1",
			"I. Сол 1:1",
			"1Thess 1:1",
			"1. Solunjanima 1:1",
			"1 Solunjanima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (srp)", () => {
		assert.equal(p.parse("Друга посланица Солуњанима 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга Солуњанима 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. посланица Солуњанима 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. Солуњанима 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Друга. Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 посланица Солуњанима 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Солуњанима 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. посланица Солуњанима 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Солуњанима 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II посланица Солуњанима 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Солуњанима 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. посланица Солуњанима 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Солуњанима 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Сол 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Solunjanima 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Solunjanima 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (srp)", () => {
		const samples = [
			"Друга посланица Солуњанима 1:1",
			"Друга Солуњанима 1:1",
			"Друга Сол 1:1",
			"Друга. посланица Солуњанима 1:1",
			"Друга. Солуњанима 1:1",
			"Друга. Сол 1:1",
			"2 посланица Солуњанима 1:1",
			"2 Солуњанима 1:1",
			"2 Сол 1:1",
			"2. посланица Солуњанима 1:1",
			"2. Солуњанима 1:1",
			"2. Сол 1:1",
			"II посланица Солуњанима 1:1",
			"II Солуњанима 1:1",
			"II Сол 1:1",
			"II. посланица Солуњанима 1:1",
			"II. Солуњанима 1:1",
			"II. Сол 1:1",
			"2Thess 1:1",
			"2. Solunjanima 1:1",
			"2 Solunjanima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (srp)", () => {
		assert.equal(p.parse("Прва посланица Тимотеју 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Прва Тимотеју 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Прва Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Прва. посланица Тимотеју 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Прва. Тимотеју 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Прва. Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 посланица Тимотеју 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тимотеју 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. посланица Тимотеју 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимотеју 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I посланица Тимотеју 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Тимотеју 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. посланица Тимотеју 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Тимотеју 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteju 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (srp)", () => {
		const samples = [
			"Прва посланица Тимотеју 1:1",
			"Прва Тимотеју 1:1",
			"Прва Тим 1:1",
			"Прва. посланица Тимотеју 1:1",
			"Прва. Тимотеју 1:1",
			"Прва. Тим 1:1",
			"1 посланица Тимотеју 1:1",
			"1 Тимотеју 1:1",
			"1 Тим 1:1",
			"1. посланица Тимотеју 1:1",
			"1. Тимотеју 1:1",
			"1. Тим 1:1",
			"I посланица Тимотеју 1:1",
			"I Тимотеју 1:1",
			"I Тим 1:1",
			"I. посланица Тимотеју 1:1",
			"I. Тимотеју 1:1",
			"I. Тим 1:1",
			"1Tim 1:1",
			"1. Timoteju 1:1",
			"1 Timoteju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (srp)", () => {
		assert.equal(p.parse("Друга посланица Тимотеју 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга Тимотеју 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга. посланица Тимотеју 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга. Тимотеју 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Друга. Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 посланица Тимотеју 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тимотеју 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. посланица Тимотеју 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимотеју 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II посланица Тимотеју 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Тимотеју 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. посланица Тимотеју 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Тимотеју 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteju 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (srp)", () => {
		const samples = [
			"Друга посланица Тимотеју 1:1",
			"Друга Тимотеју 1:1",
			"Друга Тим 1:1",
			"Друга. посланица Тимотеју 1:1",
			"Друга. Тимотеју 1:1",
			"Друга. Тим 1:1",
			"2 посланица Тимотеју 1:1",
			"2 Тимотеју 1:1",
			"2 Тим 1:1",
			"2. посланица Тимотеју 1:1",
			"2. Тимотеју 1:1",
			"2. Тим 1:1",
			"II посланица Тимотеју 1:1",
			"II Тимотеју 1:1",
			"II Тим 1:1",
			"II. посланица Тимотеју 1:1",
			"II. Тимотеју 1:1",
			"II. Тим 1:1",
			"2Tim 1:1",
			"2. Timoteju 1:1",
			"2 Timoteju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (srp)", () => {
		assert.equal(p.parse("Посланица Титу 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Титу 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (srp)", () => {
		const samples = [
			"Посланица Титу 1:1",
			"Titus 1:1",
			"Титу 1:1",
			"Тит 1:1",
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (srp)", () => {
		assert.equal(p.parse("Посланица Филимону 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филимону 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Фил 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimonu 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonu 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филмону 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (srp)", () => {
		const samples = [
			"Посланица Филимону 1:1",
			"Филимону 1:1",
			"Phlm 1:1",
			"Фил 1:1",
			"Флм 1:1",
			"Filimonu 1:1",
			"Filemonu 1:1",
			"Филмону 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (srp)", () => {
		assert.equal(p.parse("Посланица Јеврејима 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Јеврејима 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Јев 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Jevrejima 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (srp)", () => {
		const samples = [
			"Посланица Јеврејима 1:1",
			"Јеврејима 1:1",
			"Heb 1:1",
			"Јев 1:1",
			"Jevrejima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (srp)", () => {
		assert.equal(p.parse("Посланица Јаковљева 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Јаковљева 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Јаковова 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Јаков 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Јак 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakovljeva 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (srp)", () => {
		const samples = [
			"Посланица Јаковљева 1:1",
			"Јаковљева 1:1",
			"Јаковова 1:1",
			"Јаков 1:1",
			"Jas 1:1",
			"Јак 1:1",
			"Jakovljeva 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (srp)", () => {
		assert.equal(p.parse("Прва посланица Петрова 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Прва Петрова 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Прва Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Прва Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Прва. посланица Петрова 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Прва. Петрова 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Прва. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Прва. Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 посланица Петрова 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петрова 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. посланица Петрова 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петрова 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I посланица Петрова 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Петрова 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. посланица Петрова 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Петрова 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petrova 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (srp)", () => {
		const samples = [
			"Прва посланица Петрова 1:1",
			"Прва Петрова 1:1",
			"Прва Петр 1:1",
			"Прва Пет 1:1",
			"Прва. посланица Петрова 1:1",
			"Прва. Петрова 1:1",
			"Прва. Петр 1:1",
			"Прва. Пет 1:1",
			"1 посланица Петрова 1:1",
			"1 Петрова 1:1",
			"1 Петр 1:1",
			"1 Пет 1:1",
			"1. посланица Петрова 1:1",
			"1. Петрова 1:1",
			"1. Петр 1:1",
			"1. Пет 1:1",
			"I посланица Петрова 1:1",
			"I Петрова 1:1",
			"I Петр 1:1",
			"I Пет 1:1",
			"I. посланица Петрова 1:1",
			"I. Петрова 1:1",
			"I. Петр 1:1",
			"I. Пет 1:1",
			"1Pet 1:1",
			"1. Petrova 1:1",
			"1 Petrova 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (srp)", () => {
		assert.equal(p.parse("Друга посланица Петрова 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга Петрова 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга. посланица Петрова 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга. Петрова 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Друга. Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 посланица Петрова 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петрова 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. посланица Петрова 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петрова 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II посланица Петрова 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Петрова 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. посланица Петрова 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Петрова 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petrova 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (srp)", () => {
		const samples = [
			"Друга посланица Петрова 1:1",
			"Друга Петрова 1:1",
			"Друга Петр 1:1",
			"Друга Пет 1:1",
			"Друга. посланица Петрова 1:1",
			"Друга. Петрова 1:1",
			"Друга. Петр 1:1",
			"Друга. Пет 1:1",
			"2 посланица Петрова 1:1",
			"2 Петрова 1:1",
			"2 Петр 1:1",
			"2 Пет 1:1",
			"2. посланица Петрова 1:1",
			"2. Петрова 1:1",
			"2. Петр 1:1",
			"2. Пет 1:1",
			"II посланица Петрова 1:1",
			"II Петрова 1:1",
			"II Петр 1:1",
			"II Пет 1:1",
			"II. посланица Петрова 1:1",
			"II. Петрова 1:1",
			"II. Петр 1:1",
			"II. Пет 1:1",
			"2Pet 1:1",
			"2. Petrova 1:1",
			"2 Petrova 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (srp)", () => {
		assert.equal(p.parse("Посланица Јудина 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Јаковљевог 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Јудина 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Јуде 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Јуд 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Јд 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judina 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (srp)", () => {
		const samples = [
			"Посланица Јудина 1:1",
			"Јаковљевог 1:1",
			"Јудина 1:1",
			"Jude 1:1",
			"Јуде 1:1",
			"Јуд 1:1",
			"Јд 1:1",
			"Judina 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (srp)", () => {
		assert.equal(p.parse("Књига Товијина 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Тобија 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Товит 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Тов 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (srp)", () => {
		const samples = [
			"Књига Товијина 1:1",
			"Тобија 1:1",
			"Товит 1:1",
			"Tob 1:1",
			"Тов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (srp)", () => {
		assert.equal(p.parse("Књига о Јудити 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Јудита 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (srp)", () => {
		const samples = [
			"Књига о Јудити 1:1",
			"Јудита 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (srp)", () => {
		assert.equal(p.parse("Барух 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Варух 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Вар 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (srp)", () => {
		const samples = [
			"Барух 1:1",
			"Варух 1:1",
			"Bar 1:1",
			"Вар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (srp)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (srp)", () => {
		const samples = [
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (srp)", () => {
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
describe("Parser helper should handle chapters (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (srp)", () => {
		assert.equal(p.parse("Titus 1:1, поглавља 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 поглавља 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, глава 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 глава 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (srp)", () => {
		assert.equal(p.parse("Exod 1:1 стихови 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm стихови 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 стих 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm стих 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (srp)", () => {
		assert.equal(p.parse("Exod 1:1 и 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 и 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (srp)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (srp)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (srp)", () => {
		assert.deepEqual(p.parse("Lev 1 (ERV)").osis_and_translations(), [["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (srp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Прва посланица Јованова - Трећом посланица Јованова").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Прва посланица Јованова – Трећом посланица Јованова").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Прва посланица Јованова — Трећом посланица Јованова").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (srp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (srp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
