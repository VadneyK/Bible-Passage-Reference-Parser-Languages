import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mgq.js";

describe("Localized book Rev (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mgq)", () => {
		assert.equal(p.parse("Wukuwi wa Yookhani 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mgq)", () => {
		const samples = [
			"Wukuwi wa Yookhani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mgq)", () => {
		assert.equal(p.parse("Mataayi 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mgq)", () => {
		const samples = [
			"Mataayi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mgq)", () => {
		assert.equal(p.parse("Maalika 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mgq)", () => {
		const samples = [
			"Maalika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mgq)", () => {
		assert.equal(p.parse("Luuka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mgq)", () => {
		const samples = [
			"Luuka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mgq)", () => {
		assert.equal(p.parse("1 Yookhani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yookhani 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mgq)", () => {
		const samples = [
			"1 Yookhani 1:1",
			"1. Yookhani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mgq)", () => {
		assert.equal(p.parse("2 Yookhani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yookhani 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mgq)", () => {
		const samples = [
			"2 Yookhani 1:1",
			"2. Yookhani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mgq)", () => {
		assert.equal(p.parse("3 Yookhani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yookhani 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mgq)", () => {
		const samples = [
			"3 Yookhani 1:1",
			"3. Yookhani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mgq)", () => {
		assert.equal(p.parse("Yookhani 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mgq)", () => {
		const samples = [
			"Yookhani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mgq)", () => {
		assert.equal(p.parse("Mbombo zya Bhasundikwa 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mgq)", () => {
		const samples = [
			"Mbombo zya Bhasundikwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mgq)", () => {
		assert.equal(p.parse("Bhaluumi 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mgq)", () => {
		const samples = [
			"Bhaluumi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mgq)", () => {
		assert.equal(p.parse("1 Bhakolinso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bhakolinso 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mgq)", () => {
		const samples = [
			"1 Bhakolinso 1:1",
			"1. Bhakolinso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mgq)", () => {
		assert.equal(p.parse("2 Bhakolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bhakolinso 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mgq)", () => {
		const samples = [
			"2 Bhakolinso 1:1",
			"2. Bhakolinso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mgq)", () => {
		assert.equal(p.parse("Bhakolosaayi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mgq)", () => {
		const samples = [
			"Bhakolosaayi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mgq)", () => {
		assert.equal(p.parse("Bhagalatiya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mgq)", () => {
		const samples = [
			"Bhagalatiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mgq)", () => {
		assert.equal(p.parse("Bhaefeeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mgq)", () => {
		const samples = [
			"Bhaefeeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mgq)", () => {
		assert.equal(p.parse("Bhafiliipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mgq)", () => {
		const samples = [
			"Bhafiliipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mgq)", () => {
		assert.equal(p.parse("1 Bhatesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Bhatesalonike 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mgq)", () => {
		const samples = [
			"1 Bhatesalonike 1:1",
			"1. Bhatesalonike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mgq)", () => {
		assert.equal(p.parse("2 Bhatesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Bhatesalonike 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mgq)", () => {
		const samples = [
			"2 Bhatesalonike 1:1",
			"2. Bhatesalonike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mgq)", () => {
		assert.equal(p.parse("1 Tiimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tiimoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mgq)", () => {
		const samples = [
			"1 Tiimoti 1:1",
			"1. Tiimoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mgq)", () => {
		assert.equal(p.parse("2 Tiimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tiimoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mgq)", () => {
		const samples = [
			"2 Tiimoti 1:1",
			"2. Tiimoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mgq)", () => {
		assert.equal(p.parse("Tiito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mgq)", () => {
		const samples = [
			"Tiito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mgq)", () => {
		assert.equal(p.parse("Fiilimooni 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mgq)", () => {
		const samples = [
			"Fiilimooni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mgq)", () => {
		assert.equal(p.parse("Bhaebulaniya 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mgq)", () => {
		const samples = [
			"Bhaebulaniya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mgq)", () => {
		assert.equal(p.parse("Yaakobo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mgq)", () => {
		const samples = [
			"Yaakobo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mgq)", () => {
		assert.equal(p.parse("1 Peeteli 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peeteli 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mgq)", () => {
		const samples = [
			"1 Peeteli 1:1",
			"1. Peeteli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mgq)", () => {
		assert.equal(p.parse("2 Peeteli 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peeteli 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mgq)", () => {
		const samples = [
			"2 Peeteli 1:1",
			"2. Peeteli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mgq)", () => {
		assert.equal(p.parse("Yʉʉda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mgq)", () => {
		const samples = [
			"Yʉʉda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mgq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mgq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yookhani - 3 Yookhani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yookhani – 3 Yookhani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yookhani — 3 Yookhani").osis(), "1John.1-3John.1");
	});
});
