import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sbk.js";

describe("Localized book Rev (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sbk)", () => {
		assert.equal(p.parse("ɨNyʉʉbhʉlo 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sbk)", () => {
		const samples = [
			"ɨNyʉʉbhʉlo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sbk)", () => {
		assert.equal(p.parse("Mataayo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sbk)", () => {
		const samples = [
			"Mataayo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sbk)", () => {
		assert.equal(p.parse("Maalʉko 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sbk)", () => {
		const samples = [
			"Maalʉko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sbk)", () => {
		assert.equal(p.parse("Luuka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sbk)", () => {
		const samples = [
			"Luuka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sbk)", () => {
		assert.equal(p.parse("1 Yoohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoohani 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sbk)", () => {
		const samples = [
			"1 Yoohani 1:1",
			"1. Yoohani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sbk)", () => {
		assert.equal(p.parse("2 Yoohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoohani 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sbk)", () => {
		const samples = [
			"2 Yoohani 1:1",
			"2. Yoohani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sbk)", () => {
		assert.equal(p.parse("3 Yoohani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoohani 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sbk)", () => {
		const samples = [
			"3 Yoohani 1:1",
			"3. Yoohani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sbk)", () => {
		assert.equal(p.parse("Yoohani 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sbk)", () => {
		const samples = [
			"Yoohani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sbk)", () => {
		assert.equal(p.parse("ɨMbombo ɨzya Bhasontwa 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sbk)", () => {
		const samples = [
			"ɨMbombo ɨzya Bhasontwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sbk)", () => {
		assert.equal(p.parse("aBhaluumi 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sbk)", () => {
		const samples = [
			"aBhaluumi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sbk)", () => {
		assert.equal(p.parse("1 Abhakolinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abhakolinto 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sbk)", () => {
		const samples = [
			"1 Abhakolinto 1:1",
			"1. Abhakolinto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sbk)", () => {
		assert.equal(p.parse("2 Abhakolinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abhakolinto 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sbk)", () => {
		const samples = [
			"2 Abhakolinto 1:1",
			"2. Abhakolinto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sbk)", () => {
		assert.equal(p.parse("aBhakolosaayi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sbk)", () => {
		const samples = [
			"aBhakolosaayi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sbk)", () => {
		assert.equal(p.parse("aBhagalatiya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sbk)", () => {
		const samples = [
			"aBhagalatiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sbk)", () => {
		assert.equal(p.parse("aBhaefeeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sbk)", () => {
		const samples = [
			"aBhaefeeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sbk)", () => {
		assert.equal(p.parse("aBhafiliipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sbk)", () => {
		const samples = [
			"aBhafiliipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sbk)", () => {
		assert.equal(p.parse("1 Abhatesaloniike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abhatesaloniike 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sbk)", () => {
		const samples = [
			"1 Abhatesaloniike 1:1",
			"1. Abhatesaloniike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sbk)", () => {
		assert.equal(p.parse("2 Abhatesaloniike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abhatesaloniike 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sbk)", () => {
		const samples = [
			"2 Abhatesaloniike 1:1",
			"2. Abhatesaloniike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sbk)", () => {
		assert.equal(p.parse("1 Tiimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tiimoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sbk)", () => {
		const samples = [
			"1 Tiimoti 1:1",
			"1. Tiimoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sbk)", () => {
		assert.equal(p.parse("2 Tiimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tiimoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sbk)", () => {
		const samples = [
			"2 Tiimoti 1:1",
			"2. Tiimoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sbk)", () => {
		assert.equal(p.parse("Tiito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sbk)", () => {
		const samples = [
			"Tiito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sbk)", () => {
		assert.equal(p.parse("Filimooni 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sbk)", () => {
		const samples = [
			"Filimooni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sbk)", () => {
		assert.equal(p.parse("aBhaebulaniya 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sbk)", () => {
		const samples = [
			"aBhaebulaniya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sbk)", () => {
		assert.equal(p.parse("Yaakobo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sbk)", () => {
		const samples = [
			"Yaakobo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sbk)", () => {
		assert.equal(p.parse("1 Peeteli 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peeteli 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sbk)", () => {
		const samples = [
			"1 Peeteli 1:1",
			"1. Peeteli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sbk)", () => {
		assert.equal(p.parse("2 Peeteli 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peeteli 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sbk)", () => {
		const samples = [
			"2 Peeteli 1:1",
			"2. Peeteli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sbk)", () => {
		assert.equal(p.parse("Yuuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sbk)", () => {
		const samples = [
			"Yuuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sbk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoohani - 3 Yoohani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoohani – 3 Yoohani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoohani — 3 Yoohani").osis(), "1John.1-3John.1");
	});
});
