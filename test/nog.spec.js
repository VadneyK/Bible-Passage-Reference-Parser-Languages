import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nog.js";

describe("Localized book Rev (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nog)", () => {
		assert.equal(p.parse("Ашылув 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ашы. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nog)", () => {
		const samples = [
			"Ашылув 1:1",
			"Ашы. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nog)", () => {
		assert.equal(p.parse("Матай 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nog)", () => {
		const samples = [
			"Матай 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nog)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nog)", () => {
		const samples = [
			"Марк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nog)", () => {
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nog)", () => {
		const samples = [
			"Лука 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nog)", () => {
		assert.equal(p.parse("1 Яхъя 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Яхъя 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nog)", () => {
		const samples = [
			"1 Яхъя 1:1",
			"1. Яхъя 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nog)", () => {
		assert.equal(p.parse("2 Яхъя 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Яхъя 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nog)", () => {
		const samples = [
			"2 Яхъя 1:1",
			"2. Яхъя 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nog)", () => {
		assert.equal(p.parse("3 Яхъя 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Яхъя 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nog)", () => {
		const samples = [
			"3 Яхъя 1:1",
			"3. Яхъя 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nog)", () => {
		assert.equal(p.parse("Яхья 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nog)", () => {
		const samples = [
			"Яхья 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nog)", () => {
		assert.equal(p.parse("Ислер 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nog)", () => {
		const samples = [
			"Ислер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nog)", () => {
		assert.equal(p.parse("Урымшылар 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nog)", () => {
		const samples = [
			"Урымшылар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nog)", () => {
		assert.equal(p.parse("1 Коринтшилер 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринтшилер 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nog)", () => {
		const samples = [
			"1 Коринтшилер 1:1",
			"1. Коринтшилер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nog)", () => {
		assert.equal(p.parse("2 Коринтшилер 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринтшилер 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nog)", () => {
		const samples = [
			"2 Коринтшилер 1:1",
			"2. Коринтшилер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nog)", () => {
		assert.equal(p.parse("Колосшылар 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nog)", () => {
		const samples = [
			"Колосшылар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nog)", () => {
		assert.equal(p.parse("Галатияшылар 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nog)", () => {
		const samples = [
			"Галатияшылар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nog)", () => {
		assert.equal(p.parse("Эфесшилер 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nog)", () => {
		const samples = [
			"Эфесшилер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nog)", () => {
		assert.equal(p.parse("Пилипшилер 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nog)", () => {
		const samples = [
			"Пилипшилер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nog)", () => {
		assert.equal(p.parse("1 Салоникшилер 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Салоникшилер 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nog)", () => {
		const samples = [
			"1 Салоникшилер 1:1",
			"1. Салоникшилер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nog)", () => {
		assert.equal(p.parse("2 Салоникшилер 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Салоникшилер 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nog)", () => {
		const samples = [
			"2 Салоникшилер 1:1",
			"2. Салоникшилер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nog)", () => {
		assert.equal(p.parse("1 Тимотей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимотей 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nog)", () => {
		const samples = [
			"1 Тимотей 1:1",
			"1. Тимотей 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nog)", () => {
		assert.equal(p.parse("2 Тимотей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимотей 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nog)", () => {
		const samples = [
			"2 Тимотей 1:1",
			"2. Тимотей 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nog)", () => {
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nog)", () => {
		const samples = [
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nog)", () => {
		assert.equal(p.parse("Пилимон 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nog)", () => {
		const samples = [
			"Пилимон 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nog)", () => {
		assert.equal(p.parse("Ювытлар 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nog)", () => {
		const samples = [
			"Ювытлар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nog)", () => {
		assert.equal(p.parse("Якуп 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nog)", () => {
		const samples = [
			"Якуп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nog)", () => {
		assert.equal(p.parse("1 Петер 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петер 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nog)", () => {
		const samples = [
			"1 Петер 1:1",
			"1. Петер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nog)", () => {
		assert.equal(p.parse("2 Петер 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петер 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nog)", () => {
		const samples = [
			"2 Петер 1:1",
			"2. Петер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nog)", () => {
		assert.equal(p.parse("Юда 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nog)", () => {
		const samples = [
			"Юда 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nog)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nog)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Яхъя - 3 Яхъя").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Яхъя – 3 Яхъя").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Яхъя — 3 Яхъя").osis(), "1John.1-3John.1");
	});
});
