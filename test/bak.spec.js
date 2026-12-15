import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bak.js";

describe("Localized book Gen (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bak)", () => {
		assert.equal(p.parse("Башланмыш 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Баш 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bak)", () => {
		const samples = [
			"Башланмыш 1:1",
			"Баш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bak)", () => {
		assert.equal(p.parse("Сығыу 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Сығ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bak)", () => {
		const samples = [
			"Сығыу 1:1",
			"Сығ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bak)", () => {
		assert.equal(p.parse("Левиҙәр 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лев 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bak)", () => {
		const samples = [
			"Левиҙәр 1:1",
			"Лев 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bak)", () => {
		assert.equal(p.parse("Иҫәп алыу 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Иҫәп 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Иҫп 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bak)", () => {
		const samples = [
			"Иҫәп алыу 1:1",
			"Иҫәп 1:1",
			"Иҫп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bak)", () => {
		assert.equal(p.parse("Һыҡтау 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Һҡт 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bak)", () => {
		const samples = [
			"Һыҡтау 1:1",
			"Һҡт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bak)", () => {
		assert.equal(p.parse("Асылыш 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Асл 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bak)", () => {
		const samples = [
			"Асылыш 1:1",
			"Асл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bak)", () => {
		assert.equal(p.parse("Ҡабатлап әйтелгән ҡанун 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ҡабат 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ҡанун 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ҡнн 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bak)", () => {
		const samples = [
			"Ҡабатлап әйтелгән ҡанун 1:1",
			"Ҡабат 1:1",
			"Ҡанун 1:1",
			"Ҡнн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bak)", () => {
		assert.equal(p.parse("Йушағ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Йуш 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bak)", () => {
		const samples = [
			"Йушағ 1:1",
			"Йуш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bak)", () => {
		assert.equal(p.parse("Хакимдар 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Хак 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bak)", () => {
		const samples = [
			"Хакимдар 1:1",
			"Хак 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bak)", () => {
		assert.equal(p.parse("Руҫ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bak)", () => {
		const samples = [
			"Руҫ 1:1",
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bak)", () => {
		assert.equal(p.parse("Ишағыяһ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Иша 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ишғ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bak)", () => {
		const samples = [
			"Ишағыяһ 1:1",
			"Иша 1:1",
			"Ишғ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bak)", () => {
		assert.equal(p.parse("Ііі Батшалар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Бат 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bak)", () => {
		const samples = [
			"Ііі Батшалар 1:1",
			"3 Бат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bak)", () => {
		assert.equal(p.parse("IV Батшалар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Бат 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ІV Батшалар 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bak)", () => {
		const samples = [
			"IV Батшалар 1:1",
			"4 Бат 1:1",
			"ІV Батшалар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bak)", () => {
		assert.equal(p.parse("1 Батшалар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Бат 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Батшалар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Бат 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("І Батшалар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("І Бат 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("І. Батшалар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("І. Бат 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bak)", () => {
		const samples = [
			"1 Батшалар 1:1",
			"1 Бат 1:1",
			"1. Батшалар 1:1",
			"1. Бат 1:1",
			"І Батшалар 1:1",
			"І Бат 1:1",
			"І. Батшалар 1:1",
			"І. Бат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bak)", () => {
		assert.equal(p.parse("2 Батшалар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Бат 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Батшалар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Бат 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Іі Батшалар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Іі Бат 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Іі. Батшалар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Іі. Бат 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bak)", () => {
		const samples = [
			"2 Батшалар 1:1",
			"2 Бат 1:1",
			"2. Батшалар 1:1",
			"2. Бат 1:1",
			"Іі Батшалар 1:1",
			"Іі Бат 1:1",
			"Іі. Батшалар 1:1",
			"Іі. Бат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bak)", () => {
		assert.equal(p.parse("1 Йылъяҙма 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Йыл 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Йылъяҙма 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Йыл 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("І Йылъяҙма 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("І Йыл 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("І. Йылъяҙма 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("І. Йыл 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bak)", () => {
		const samples = [
			"1 Йылъяҙма 1:1",
			"1 Йыл 1:1",
			"1. Йылъяҙма 1:1",
			"1. Йыл 1:1",
			"І Йылъяҙма 1:1",
			"І Йыл 1:1",
			"І. Йылъяҙма 1:1",
			"І. Йыл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bak)", () => {
		assert.equal(p.parse("2 Йылъяҙма 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Йыл 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Йылъяҙма 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Йыл 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Іі Йылъяҙма 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Іі Йыл 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Іі. Йылъяҙма 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Іі. Йыл 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bak)", () => {
		const samples = [
			"2 Йылъяҙма 1:1",
			"2 Йыл 1:1",
			"2. Йылъяҙма 1:1",
			"2. Йыл 1:1",
			"Іі Йылъяҙма 1:1",
			"Іі Йыл 1:1",
			"Іі. Йылъяҙма 1:1",
			"Іі. Йыл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bak)", () => {
		assert.equal(p.parse("Ғөзәйер 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ғөз 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bak)", () => {
		const samples = [
			"Ғөзәйер 1:1",
			"Ғөз 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bak)", () => {
		assert.equal(p.parse("Нөхәмияһ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нөх 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bak)", () => {
		const samples = [
			"Нөхәмияһ 1:1",
			"Нөх 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bak)", () => {
		assert.equal(p.parse("Эстер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эст 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bak)", () => {
		const samples = [
			"Эстер 1:1",
			"Эст 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bak)", () => {
		assert.equal(p.parse("Әйүп 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Әйп 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bak)", () => {
		const samples = [
			"Әйүп 1:1",
			"Әйп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bak)", () => {
		assert.equal(p.parse("Зәбүр 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Зәб 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bak)", () => {
		const samples = [
			"Зәбүр 1:1",
			"Зәб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bak)", () => {
		assert.equal(p.parse("Әйтемдәре 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Хикмәттәр 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Әйтем 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Хик 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bak)", () => {
		const samples = [
			"Әйтемдәре 1:1",
			"Хикмәттәр 1:1",
			"Әйтем 1:1",
			"Хик 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bak)", () => {
		assert.equal(p.parse("Вәғәзсе 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Вәғ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bak)", () => {
		const samples = [
			"Вәғәзсе 1:1",
			"Вәғ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bak)", () => {
		assert.equal(p.parse("Йырҙар йыры 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Йыр 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bak)", () => {
		const samples = [
			"Йырҙар йыры 1:1",
			"Йыр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bak)", () => {
		assert.equal(p.parse("Йермеяһ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Йер 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bak)", () => {
		const samples = [
			"Йермеяһ 1:1",
			"Йер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bak)", () => {
		assert.equal(p.parse("Зөлкифел 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Зөл 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bak)", () => {
		const samples = [
			"Зөлкифел 1:1",
			"Зөл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bak)", () => {
		assert.equal(p.parse("Даниил 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Днл 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bak)", () => {
		const samples = [
			"Даниил 1:1",
			"Дан 1:1",
			"Днл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bak)", () => {
		assert.equal(p.parse("Һошеяғ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Һош 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bak)", () => {
		const samples = [
			"Һошеяғ 1:1",
			"Һош 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bak)", () => {
		assert.equal(p.parse("Йоил пәйғәмбәр китабы 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Йоил 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Йои 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bak)", () => {
		const samples = [
			"Йоил пәйғәмбәр китабы 1:1",
			"Йоил 1:1",
			"Йои 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bak)", () => {
		assert.equal(p.parse("Ғамос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ғам 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bak)", () => {
		const samples = [
			"Ғамос 1:1",
			"Ғам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bak)", () => {
		assert.equal(p.parse("Ғовадъяһ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ғовад 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ғов 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bak)", () => {
		const samples = [
			"Ғовадъяһ 1:1",
			"Ғовад 1:1",
			"Ғов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bak)", () => {
		assert.equal(p.parse("Юныс 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Юнс 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bak)", () => {
		const samples = [
			"Юныс 1:1",
			"Юнс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bak)", () => {
		assert.equal(p.parse("Миха 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мих 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bak)", () => {
		const samples = [
			"Миха 1:1",
			"Мих 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bak)", () => {
		assert.equal(p.parse("Нахум 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Нхм 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bak)", () => {
		const samples = [
			"Нахум 1:1",
			"Нхм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bak)", () => {
		assert.equal(p.parse("Хаваҡҡуҡ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Хаваҡ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Хав 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bak)", () => {
		const samples = [
			"Хаваҡҡуҡ 1:1",
			"Хаваҡ 1:1",
			"Хав 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bak)", () => {
		assert.equal(p.parse("Сефанъяһ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Сеф 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bak)", () => {
		const samples = [
			"Сефанъяһ 1:1",
			"Сеф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bak)", () => {
		assert.equal(p.parse("Хаггай 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Хаг 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bak)", () => {
		const samples = [
			"Хаггай 1:1",
			"Хаг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bak)", () => {
		assert.equal(p.parse("Зәкәрьяһ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зәк 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bak)", () => {
		const samples = [
			"Зәкәрьяһ 1:1",
			"Зәк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bak)", () => {
		assert.equal(p.parse("Малахи 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Млх 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bak)", () => {
		const samples = [
			"Малахи 1:1",
			"Мал 1:1",
			"Млх 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bak)", () => {
		assert.equal(p.parse("Маҫҫайос 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матфей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Маҫ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bak)", () => {
		const samples = [
			"Маҫҫайос 1:1",
			"Матфей 1:1",
			"Маҫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bak)", () => {
		assert.equal(p.parse("Маркус 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мрк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bak)", () => {
		const samples = [
			"Маркус 1:1",
			"Марк 1:1",
			"Мрк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bak)", () => {
		assert.equal(p.parse("Лукас 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bak)", () => {
		const samples = [
			"Лукас 1:1",
			"Лука 1:1",
			"Лк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bak)", () => {
		assert.equal(p.parse("Ііі Яхъя 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Яхъя 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ях 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bak)", () => {
		const samples = [
			"Ііі Яхъя 1:1",
			"3 Яхъя 1:1",
			"3 Ях 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bak)", () => {
		assert.equal(p.parse("1 Яхъя 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ях 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Яхъя 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ях 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("І Яхъя 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("І Ях 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("І. Яхъя 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("І. Ях 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bak)", () => {
		const samples = [
			"1 Яхъя 1:1",
			"1 Ях 1:1",
			"1. Яхъя 1:1",
			"1. Ях 1:1",
			"І Яхъя 1:1",
			"І Ях 1:1",
			"І. Яхъя 1:1",
			"І. Ях 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bak)", () => {
		assert.equal(p.parse("2 Яхъя 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ях 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Яхъя 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ях 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Іі Яхъя 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Іі Ях 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Іі. Яхъя 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Іі. Ях 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bak)", () => {
		const samples = [
			"2 Яхъя 1:1",
			"2 Ях 1:1",
			"2. Яхъя 1:1",
			"2. Ях 1:1",
			"Іі Яхъя 1:1",
			"Іі Ях 1:1",
			"Іі. Яхъя 1:1",
			"Іі. Ях 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bak)", () => {
		assert.equal(p.parse("Яхъя 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ях 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bak)", () => {
		const samples = [
			"Яхъя 1:1",
			"Ях 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bak)", () => {
		assert.equal(p.parse("Ғәмәлдәр 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ғмл 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bak)", () => {
		const samples = [
			"Ғәмәлдәр 1:1",
			"Ғмл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bak)", () => {
		assert.equal(p.parse("Римдарға 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bak)", () => {
		const samples = [
			"Римдарға 1:1",
			"Рим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bak)", () => {
		assert.equal(p.parse("1 Коринҫостарға 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринфтарға 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринҫостарға 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфтарға 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("І Коринҫостарға 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("І Коринфтарға 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("І Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("І. Коринҫостарға 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("І. Коринфтарға 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("І. Кор 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bak)", () => {
		const samples = [
			"1 Коринҫостарға 1:1",
			"1 Коринфтарға 1:1",
			"1 Кор 1:1",
			"1. Коринҫостарға 1:1",
			"1. Коринфтарға 1:1",
			"1. Кор 1:1",
			"І Коринҫостарға 1:1",
			"І Коринфтарға 1:1",
			"І Кор 1:1",
			"І. Коринҫостарға 1:1",
			"І. Коринфтарға 1:1",
			"І. Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bak)", () => {
		assert.equal(p.parse("2 Коринҫостарға 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринфтарға 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринҫостарға 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфтарға 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Іі Коринҫостарға 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Іі Коринфтарға 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Іі Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Іі. Коринҫостарға 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Іі. Коринфтарға 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Іі. Кор 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bak)", () => {
		const samples = [
			"2 Коринҫостарға 1:1",
			"2 Коринфтарға 1:1",
			"2 Кор 1:1",
			"2. Коринҫостарға 1:1",
			"2. Коринфтарға 1:1",
			"2. Кор 1:1",
			"Іі Коринҫостарға 1:1",
			"Іі Коринфтарға 1:1",
			"Іі Кор 1:1",
			"Іі. Коринҫостарға 1:1",
			"Іі. Коринфтарға 1:1",
			"Іі. Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bak)", () => {
		assert.equal(p.parse("Колоссайҙарға 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колосстарға 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bak)", () => {
		const samples = [
			"Колоссайҙарға 1:1",
			"Колосстарға 1:1",
			"Кол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bak)", () => {
		assert.equal(p.parse("Галаттарға 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Глт 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bak)", () => {
		const samples = [
			"Галаттарға 1:1",
			"Глт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bak)", () => {
		assert.equal(p.parse("Ефестарға 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфестарға 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфс 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bak)", () => {
		const samples = [
			"Ефестарға 1:1",
			"Эфестарға 1:1",
			"Эфс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bak)", () => {
		assert.equal(p.parse("Филиппойҙарға 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филиптарға 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bak)", () => {
		const samples = [
			"Филиппойҙарға 1:1",
			"Филиптарға 1:1",
			"Флп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bak)", () => {
		assert.equal(p.parse("1 Тессалоникеларға 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Фессалоникаларға 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Тес 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Тессалоникеларға 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фессалоникаларға 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Тес 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("І Тессалоникеларға 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("І Фессалоникаларға 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("І Тес 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("І. Тессалоникеларға 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("І. Фессалоникаларға 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("І. Тес 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bak)", () => {
		const samples = [
			"1 Тессалоникеларға 1:1",
			"1 Фессалоникаларға 1:1",
			"1 Тес 1:1",
			"1. Тессалоникеларға 1:1",
			"1. Фессалоникаларға 1:1",
			"1. Тес 1:1",
			"І Тессалоникеларға 1:1",
			"І Фессалоникаларға 1:1",
			"І Тес 1:1",
			"І. Тессалоникеларға 1:1",
			"І. Фессалоникаларға 1:1",
			"І. Тес 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bak)", () => {
		assert.equal(p.parse("2 Тессалоникеларға 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Фессалоникаларға 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Тес 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Тессалоникеларға 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фессалоникаларға 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Тес 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Іі Тессалоникеларға 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Іі Фессалоникаларға 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Іі Тес 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Іі. Тессалоникеларға 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Іі. Фессалоникаларға 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Іі. Тес 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bak)", () => {
		const samples = [
			"2 Тессалоникеларға 1:1",
			"2 Фессалоникаларға 1:1",
			"2 Тес 1:1",
			"2. Тессалоникеларға 1:1",
			"2. Фессалоникаларға 1:1",
			"2. Тес 1:1",
			"Іі Тессалоникеларға 1:1",
			"Іі Фессалоникаларға 1:1",
			"Іі Тес 1:1",
			"Іі. Тессалоникеларға 1:1",
			"Іі. Фессалоникаларға 1:1",
			"Іі. Тес 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bak)", () => {
		assert.equal(p.parse("1 Тимоҫеусҡа 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тимофейға 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимоҫеусҡа 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофейға 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("І Тимоҫеусҡа 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("І Тимофейға 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("І Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("І. Тимоҫеусҡа 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("І. Тимофейға 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("І. Тим 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bak)", () => {
		const samples = [
			"1 Тимоҫеусҡа 1:1",
			"1 Тимофейға 1:1",
			"1 Тим 1:1",
			"1. Тимоҫеусҡа 1:1",
			"1. Тимофейға 1:1",
			"1. Тим 1:1",
			"І Тимоҫеусҡа 1:1",
			"І Тимофейға 1:1",
			"І Тим 1:1",
			"І. Тимоҫеусҡа 1:1",
			"І. Тимофейға 1:1",
			"І. Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bak)", () => {
		assert.equal(p.parse("2 Тимоҫеусҡа 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тимофейға 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимоҫеусҡа 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофейға 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Іі Тимоҫеусҡа 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Іі Тимофейға 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Іі Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Іі. Тимоҫеусҡа 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Іі. Тимофейға 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Іі. Тим 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bak)", () => {
		const samples = [
			"2 Тимоҫеусҡа 1:1",
			"2 Тимофейға 1:1",
			"2 Тим 1:1",
			"2. Тимоҫеусҡа 1:1",
			"2. Тимофейға 1:1",
			"2. Тим 1:1",
			"Іі Тимоҫеусҡа 1:1",
			"Іі Тимофейға 1:1",
			"Іі Тим 1:1",
			"Іі. Тимоҫеусҡа 1:1",
			"Іі. Тимофейға 1:1",
			"Іі. Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bak)", () => {
		assert.equal(p.parse("Титусҡа 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Титҡа 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bak)", () => {
		const samples = [
			"Титусҡа 1:1",
			"Титҡа 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bak)", () => {
		assert.equal(p.parse("Филемонға 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филимонға 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bak)", () => {
		const samples = [
			"Филемонға 1:1",
			"Филимонға 1:1",
			"Флм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bak)", () => {
		assert.equal(p.parse("Ғивриҙәргә 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Еврейҙарға 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ғвр 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bak)", () => {
		const samples = [
			"Ғивриҙәргә 1:1",
			"Еврейҙарға 1:1",
			"Ғвр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bak)", () => {
		assert.equal(p.parse("Яҡуб 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Яҡуп 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Яҡ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bak)", () => {
		const samples = [
			"Яҡуб 1:1",
			"Яҡуп 1:1",
			"Яҡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bak)", () => {
		assert.equal(p.parse("1 Петрус 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Птр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петрус 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Птр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("І Петрус 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("І Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("І Птр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("І. Петрус 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("І. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("І. Птр 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bak)", () => {
		const samples = [
			"1 Петрус 1:1",
			"1 Петр 1:1",
			"1 Птр 1:1",
			"1. Петрус 1:1",
			"1. Петр 1:1",
			"1. Птр 1:1",
			"І Петрус 1:1",
			"І Петр 1:1",
			"І Птр 1:1",
			"І. Петрус 1:1",
			"І. Петр 1:1",
			"І. Птр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bak)", () => {
		assert.equal(p.parse("2 Петрус 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Птр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петрус 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Птр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Іі Петрус 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Іі Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Іі Птр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Іі. Петрус 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Іі. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Іі. Птр 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bak)", () => {
		const samples = [
			"2 Петрус 1:1",
			"2 Петр 1:1",
			"2 Птр 1:1",
			"2. Петрус 1:1",
			"2. Петр 1:1",
			"2. Птр 1:1",
			"Іі Петрус 1:1",
			"Іі Петр 1:1",
			"Іі Птр 1:1",
			"Іі. Петрус 1:1",
			"Іі. Петр 1:1",
			"Іі. Птр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bak)", () => {
		assert.equal(p.parse("Йәһүҙә 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Йһҙ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bak)", () => {
		const samples = [
			"Йәһүҙә 1:1",
			"Йһҙ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bak)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Яхъя - Ііі Яхъя").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Яхъя – Ііі Яхъя").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Яхъя — Ііі Яхъя").osis(), "1John.1-3John.1");
	});
});
