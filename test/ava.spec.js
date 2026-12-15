import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ava.js";

describe("Localized book Rev (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ava)", () => {
		assert.equal(p.parse("Иоанние Аллагьас загьир гьарурал ишал 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ava)", () => {
		const samples = [
			"Иоанние Аллагьас загьир гьарурал ишал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ava)", () => {
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ava)", () => {
		const samples = [
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ava)", () => {
		assert.equal(p.parse("3 Пачаби 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Пач. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ava)", () => {
		const samples = [
			"3 Пачаби 1:1",
			"3 Пач. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ava)", () => {
		assert.equal(p.parse("4 Пачаби 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Пач. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ava)", () => {
		const samples = [
			"4 Пачаби 1:1",
			"4 Пач. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ava)", () => {
		assert.equal(p.parse("1 Пачаби 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Пач. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Пачаби 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Пач. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ava)", () => {
		const samples = [
			"1 Пачаби 1:1",
			"1 Пач. 1:1",
			"1. Пачаби 1:1",
			"1. Пач. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ava)", () => {
		assert.equal(p.parse("2 Пачаби 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Пач. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Пачаби 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Пач. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ava)", () => {
		const samples = [
			"2 Пачаби 1:1",
			"2 Пач. 1:1",
			"2. Пачаби 1:1",
			"2. Пач. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ava)", () => {
		assert.equal(p.parse("Эстер 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ava)", () => {
		const samples = [
			"Эстер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ava)", () => {
		assert.equal(p.parse("Гӏакъилал рагӀаби 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ava)", () => {
		const samples = [
			"Гӏакъилал рагӀаби 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ava)", () => {
		assert.equal(p.parse("Даниял 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ava)", () => {
		const samples = [
			"Даниял 1:1",
			"Дан. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ava)", () => {
		assert.equal(p.parse("Юнус 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ava)", () => {
		const samples = [
			"Юнус 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ava)", () => {
		assert.equal(p.parse("Матфейица бицараб Рохалил хабар 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матфей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мат. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ava)", () => {
		const samples = [
			"Матфейица бицараб Рохалил хабар 1:1",
			"Матфей 1:1",
			"Мат. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ava)", () => {
		assert.equal(p.parse("Маркица бицараб Рохалил хабар 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мар. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ava)", () => {
		const samples = [
			"Маркица бицараб Рохалил хабар 1:1",
			"Мар. 1:1",
			"Марк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ava)", () => {
		assert.equal(p.parse("Лукаца бицараб Рохалил хабар 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лук. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ava)", () => {
		const samples = [
			"Лукаца бицараб Рохалил хабар 1:1",
			"Лук. 1:1",
			"Лука 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ava)", () => {
		assert.equal(p.parse("Иоаннил тӀоцебесеб кагъат 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ин. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ин. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ava)", () => {
		const samples = [
			"Иоаннил тӀоцебесеб кагъат 1:1",
			"1 Ин. 1:1",
			"1. Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ava)", () => {
		assert.equal(p.parse("Иоаннил кӀиабилеб кагъат 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ин. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ин. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ava)", () => {
		const samples = [
			"Иоаннил кӀиабилеб кагъат 1:1",
			"2 Ин. 1:1",
			"2. Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ava)", () => {
		assert.equal(p.parse("Иоаннил лъабабилеб кагъат 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ин. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ava)", () => {
		const samples = [
			"Иоаннил лъабабилеб кагъат 1:1",
			"3 Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ava)", () => {
		assert.equal(p.parse("Иоанница бицараб Рохалил хабар 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Иоанн 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ин. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ava)", () => {
		const samples = [
			"Иоанница бицараб Рохалил хабар 1:1",
			"Иоанн 1:1",
			"Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ava)", () => {
		assert.equal(p.parse("Чапарзабазул ишал 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Чап. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ava)", () => {
		const samples = [
			"Чапарзабазул ишал 1:1",
			"Чап. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ava)", () => {
		assert.equal(p.parse("Румазухъе кагъат 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рум. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ava)", () => {
		const samples = [
			"Румазухъе кагъат 1:1",
			"Рум. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ava)", () => {
		assert.equal(p.parse("1 Кор. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Коринфиязухъе тӀоцебесеб кагъат 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ava)", () => {
		const samples = [
			"1 Кор. 1:1",
			"1. Кор. 1:1",
			"Коринфиязухъе тӀоцебесеб кагъат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ava)", () => {
		assert.equal(p.parse("2 Кор. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Коринфиязухъе кӀиабилеб кагъат 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ava)", () => {
		const samples = [
			"2 Кор. 1:1",
			"2. Кор. 1:1",
			"Коринфиязухъе кӀиабилеб кагъат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ava)", () => {
		assert.equal(p.parse("Колоссиязухъе кагъат 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ava)", () => {
		const samples = [
			"Колоссиязухъе кагъат 1:1",
			"Кол. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ava)", () => {
		assert.equal(p.parse("Галатиязухъе кагъат 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ava)", () => {
		const samples = [
			"Галатиязухъе кагъат 1:1",
			"Гал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ava)", () => {
		assert.equal(p.parse("Эфесиязухъе кагъат 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ava)", () => {
		const samples = [
			"Эфесиязухъе кагъат 1:1",
			"Эф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ava)", () => {
		assert.equal(p.parse("Филиппиязухъе кагъат 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филип. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ava)", () => {
		const samples = [
			"Филиппиязухъе кагъат 1:1",
			"Филип. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ava)", () => {
		assert.equal(p.parse("1 Фес. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фес. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Фессалоникиязухъе тӀоцебесеб кагъат 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ava)", () => {
		const samples = [
			"1 Фес. 1:1",
			"1. Фес. 1:1",
			"Фессалоникиязухъе тӀоцебесеб кагъат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ava)", () => {
		assert.equal(p.parse("2 Фес. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фес. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Фессалоникиязухъе кӀиабилеб кагъат 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ava)", () => {
		const samples = [
			"2 Фес. 1:1",
			"2. Фес. 1:1",
			"Фессалоникиязухъе кӀиабилеб кагъат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ava)", () => {
		assert.equal(p.parse("1 Тим. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Тимофейихъе тӀоцебесеб кагъат 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ava)", () => {
		const samples = [
			"1 Тим. 1:1",
			"1. Тим. 1:1",
			"Тимофейихъе тӀоцебесеб кагъат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ava)", () => {
		assert.equal(p.parse("2 Тим. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Тимофейихъе кӀиабилеб кагъат 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ava)", () => {
		const samples = [
			"2 Тим. 1:1",
			"2. Тим. 1:1",
			"Тимофейихъе кӀиабилеб кагъат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ava)", () => {
		assert.equal(p.parse("Титихъе кагъат 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ava)", () => {
		const samples = [
			"Титихъе кагъат 1:1",
			"Тит. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ava)", () => {
		assert.equal(p.parse("Филемонихъе кагъат 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филим. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ava)", () => {
		const samples = [
			"Филемонихъе кагъат 1:1",
			"Филим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ava)", () => {
		assert.equal(p.parse("ЖугьутӀазухъе кагъат 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Жугь. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ava)", () => {
		const samples = [
			"ЖугьутӀазухъе кагъат 1:1",
			"Жугь. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ava)", () => {
		assert.equal(p.parse("Якъубил кагъат 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Якъ. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ava)", () => {
		const samples = [
			"Якъубил кагъат 1:1",
			"Якъ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ava)", () => {
		assert.equal(p.parse("1 Пёт. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пёт. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Пётрил тӀоцебесеб кагъат 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ava)", () => {
		const samples = [
			"1 Пёт. 1:1",
			"1. Пёт. 1:1",
			"Пётрил тӀоцебесеб кагъат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ava)", () => {
		assert.equal(p.parse("2 Пёт. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пёт. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Пётрил кӀиабилеб кагъат 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ava)", () => {
		const samples = [
			"2 Пёт. 1:1",
			"2. Пёт. 1:1",
			"Пётрил кӀиабилеб кагъат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ava)", () => {
		assert.equal(p.parse("Ягьудал кагъат 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Ягь. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ava)", () => {
		const samples = [
			"Ягьудал кагъат 1:1",
			"Ягь. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ava)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ava)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоаннил тӀоцебесеб кагъат - Иоаннил лъабабилеб кагъат").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоаннил тӀоцебесеб кагъат – Иоаннил лъабабилеб кагъат").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоаннил тӀоцебесеб кагъат — Иоаннил лъабабилеб кагъат").osis(), "1John.1-3John.1");
	});
});
