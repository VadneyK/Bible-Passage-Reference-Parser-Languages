import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sah.js";

describe("Localized book Rev (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sah)", () => {
		assert.equal(p.parse("Арыллыы 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Арыл 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sah)", () => {
		const samples = [
			"Арыллыы 1:1",
			"Арыл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (sah)", () => {
		assert.equal(p.parse("Руфь 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (sah)", () => {
		const samples = [
			"Руфь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (sah)", () => {
		assert.equal(p.parse("Эсфирь 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (sah)", () => {
		const samples = [
			"Эсфирь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (sah)", () => {
		assert.equal(p.parse("Саалтыр 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Саал 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (sah)", () => {
		const samples = [
			"Саалтыр 1:1",
			"Саал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (sah)", () => {
		assert.equal(p.parse("Аман өһө 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (sah)", () => {
		const samples = [
			"Аман өһө 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (sah)", () => {
		assert.equal(p.parse("Иона 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (sah)", () => {
		const samples = [
			"Иона 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sah)", () => {
		assert.equal(p.parse("Матфей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мф 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sah)", () => {
		const samples = [
			"Матфей 1:1",
			"Мф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sah)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sah)", () => {
		const samples = [
			"Марк 1:1",
			"Мк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sah)", () => {
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sah)", () => {
		const samples = [
			"Лука 1:1",
			"Лк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sah)", () => {
		assert.equal(p.parse("1 Иоанн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ин 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Иоанн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ин 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sah)", () => {
		const samples = [
			"1 Иоанн 1:1",
			"1 Ин 1:1",
			"1. Иоанн 1:1",
			"1. Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sah)", () => {
		assert.equal(p.parse("2 Иоанн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ин 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Иоанн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ин 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sah)", () => {
		const samples = [
			"2 Иоанн 1:1",
			"2 Ин 1:1",
			"2. Иоанн 1:1",
			"2. Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sah)", () => {
		assert.equal(p.parse("3 Иоанн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ин 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Иоанн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ин 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sah)", () => {
		const samples = [
			"3 Иоанн 1:1",
			"3 Ин 1:1",
			"3. Иоанн 1:1",
			"3. Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sah)", () => {
		assert.equal(p.parse("Иоанн 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ин 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sah)", () => {
		const samples = [
			"Иоанн 1:1",
			"Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sah)", () => {
		assert.equal(p.parse("Апостоллар 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Апос 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sah)", () => {
		const samples = [
			"Апостоллар 1:1",
			"Апос 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sah)", () => {
		assert.equal(p.parse("Рим христианнарыгар 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sah)", () => {
		const samples = [
			"Рим христианнарыгар 1:1",
			"Рим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sah)", () => {
		assert.equal(p.parse("1 Коринф христианнарыгар 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринф христианнарыгар 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sah)", () => {
		const samples = [
			"1 Коринф христианнарыгар 1:1",
			"1 Кор 1:1",
			"1. Коринф христианнарыгар 1:1",
			"1. Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sah)", () => {
		assert.equal(p.parse("2 Коринф христианнарыгар 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринф христианнарыгар 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sah)", () => {
		const samples = [
			"2 Коринф христианнарыгар 1:1",
			"2 Кор 1:1",
			"2. Коринф христианнарыгар 1:1",
			"2. Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sah)", () => {
		assert.equal(p.parse("Колосс христианнарыгар 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sah)", () => {
		const samples = [
			"Колосс христианнарыгар 1:1",
			"Кол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sah)", () => {
		assert.equal(p.parse("Галатия христианнарыгар 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sah)", () => {
		const samples = [
			"Галатия христианнарыгар 1:1",
			"Гал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sah)", () => {
		assert.equal(p.parse("Эфес христианнарыгар 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sah)", () => {
		const samples = [
			"Эфес христианнарыгар 1:1",
			"Эф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sah)", () => {
		assert.equal(p.parse("Филиппы христианнарыгар 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sah)", () => {
		const samples = [
			"Филиппы христианнарыгар 1:1",
			"Флп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sah)", () => {
		assert.equal(p.parse("1 Фессалоника христианнарыгар 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Фес 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фессалоника христианнарыгар 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фес 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sah)", () => {
		const samples = [
			"1 Фессалоника христианнарыгар 1:1",
			"1 Фес 1:1",
			"1. Фессалоника христианнарыгар 1:1",
			"1. Фес 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sah)", () => {
		assert.equal(p.parse("2 Фессалоника христианнарыгар 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Фес 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фессалоника христианнарыгар 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фес 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sah)", () => {
		const samples = [
			"2 Фессалоника христианнарыгар 1:1",
			"2 Фес 1:1",
			"2. Фессалоника христианнарыгар 1:1",
			"2. Фес 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sah)", () => {
		assert.equal(p.parse("1 Тимофейга 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофейга 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sah)", () => {
		const samples = [
			"1 Тимофейга 1:1",
			"1 Тим 1:1",
			"1. Тимофейга 1:1",
			"1. Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sah)", () => {
		assert.equal(p.parse("2 Тимофейга 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофейга 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sah)", () => {
		const samples = [
			"2 Тимофейга 1:1",
			"2 Тим 1:1",
			"2. Тимофейга 1:1",
			"2. Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sah)", () => {
		assert.equal(p.parse("Титкэ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sah)", () => {
		const samples = [
			"Титкэ 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sah)", () => {
		assert.equal(p.parse("Филимоҥҥа 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sah)", () => {
		const samples = [
			"Филимоҥҥа 1:1",
			"Флм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sah)", () => {
		assert.equal(p.parse("Еврейдэргэ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sah)", () => {
		const samples = [
			"Еврейдэргэ 1:1",
			"Евр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sah)", () => {
		assert.equal(p.parse("Иаков 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Иак 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sah)", () => {
		const samples = [
			"Иаков 1:1",
			"Иак 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sah)", () => {
		assert.equal(p.parse("1 Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пет 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sah)", () => {
		const samples = [
			"1 Петр 1:1",
			"1 Пет 1:1",
			"1. Петр 1:1",
			"1. Пет 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sah)", () => {
		assert.equal(p.parse("2 Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пет 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sah)", () => {
		const samples = [
			"2 Петр 1:1",
			"2 Пет 1:1",
			"2. Петр 1:1",
			"2. Пет 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sah)", () => {
		assert.equal(p.parse("Иуда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуд 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sah)", () => {
		const samples = [
			"Иуда 1:1",
			"Иуд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sah)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Иоанн - 3 Иоанн").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Иоанн – 3 Иоанн").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Иоанн — 3 Иоанн").osis(), "1John.1-3John.1");
	});
});
