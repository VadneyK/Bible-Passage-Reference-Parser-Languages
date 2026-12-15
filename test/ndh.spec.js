import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ndh.js";

describe("Localized book Rev (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ndh)", () => {
		assert.equal(p.parse("Bhusetuli 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ndh)", () => {
		const samples = [
			"Bhusetuli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ndh)", () => {
		assert.equal(p.parse("Mataayi 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ndh)", () => {
		const samples = [
			"Mataayi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ndh)", () => {
		assert.equal(p.parse("Maalika 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ndh)", () => {
		const samples = [
			"Maalika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ndh)", () => {
		assert.equal(p.parse("Luuka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ndh)", () => {
		const samples = [
			"Luuka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ndh)", () => {
		assert.equal(p.parse("1 Yoohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoohani 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ndh)", () => {
		const samples = [
			"1 Yoohani 1:1",
			"1. Yoohani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ndh)", () => {
		assert.equal(p.parse("2 Yoohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoohani 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ndh)", () => {
		const samples = [
			"2 Yoohani 1:1",
			"2. Yoohani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ndh)", () => {
		assert.equal(p.parse("3 Yoohani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoohani 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ndh)", () => {
		const samples = [
			"3 Yoohani 1:1",
			"3. Yoohani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ndh)", () => {
		assert.equal(p.parse("Yoohani 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ndh)", () => {
		const samples = [
			"Yoohani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ndh)", () => {
		assert.equal(p.parse("Mbombo isha Bhatumighwa 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ndh)", () => {
		const samples = [
			"Mbombo isha Bhatumighwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ndh)", () => {
		assert.equal(p.parse("Bhalooma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ndh)", () => {
		const samples = [
			"Bhalooma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ndh)", () => {
		assert.equal(p.parse("1 Bhakolinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bhakolinti 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ndh)", () => {
		const samples = [
			"1 Bhakolinti 1:1",
			"1. Bhakolinti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ndh)", () => {
		assert.equal(p.parse("2 Bhakolinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bhakolinti 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ndh)", () => {
		const samples = [
			"2 Bhakolinti 1:1",
			"2. Bhakolinti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ndh)", () => {
		assert.equal(p.parse("Bhakolosaayi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ndh)", () => {
		const samples = [
			"Bhakolosaayi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ndh)", () => {
		assert.equal(p.parse("Bhaghalatiiya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ndh)", () => {
		const samples = [
			"Bhaghalatiiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ndh)", () => {
		assert.equal(p.parse("Bhaefesi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ndh)", () => {
		const samples = [
			"Bhaefesi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ndh)", () => {
		assert.equal(p.parse("Bhafilipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ndh)", () => {
		const samples = [
			"Bhafilipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ndh)", () => {
		assert.equal(p.parse("1 Bhatesaloniike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Bhatesaloniike 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ndh)", () => {
		const samples = [
			"1 Bhatesaloniike 1:1",
			"1. Bhatesaloniike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ndh)", () => {
		assert.equal(p.parse("2 Bhatesaloniike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Bhatesaloniike 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ndh)", () => {
		const samples = [
			"2 Bhatesaloniike 1:1",
			"2. Bhatesaloniike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ndh)", () => {
		assert.equal(p.parse("1 Tiimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tiimoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ndh)", () => {
		const samples = [
			"1 Tiimoti 1:1",
			"1. Tiimoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ndh)", () => {
		assert.equal(p.parse("2 Tiimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tiimoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ndh)", () => {
		const samples = [
			"2 Tiimoti 1:1",
			"2. Tiimoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ndh)", () => {
		assert.equal(p.parse("Tiito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ndh)", () => {
		const samples = [
			"Tiito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ndh)", () => {
		assert.equal(p.parse("Filimooni 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ndh)", () => {
		const samples = [
			"Filimooni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ndh)", () => {
		assert.equal(p.parse("Bhahibhuli 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ndh)", () => {
		const samples = [
			"Bhahibhuli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ndh)", () => {
		assert.equal(p.parse("Yaakobhu 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ndh)", () => {
		const samples = [
			"Yaakobhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ndh)", () => {
		assert.equal(p.parse("1 Peeteli 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peeteli 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ndh)", () => {
		const samples = [
			"1 Peeteli 1:1",
			"1. Peeteli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ndh)", () => {
		assert.equal(p.parse("2 Peeteli 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peeteli 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ndh)", () => {
		const samples = [
			"2 Peeteli 1:1",
			"2. Peeteli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ndh)", () => {
		assert.equal(p.parse("Yuuta 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ndh)", () => {
		const samples = [
			"Yuuta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ndh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ndh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoohani - 3 Yoohani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoohani – 3 Yoohani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoohani — 3 Yoohani").osis(), "1John.1-3John.1");
	});
});
