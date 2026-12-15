import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tlj.js";

describe("Localized book Rev (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tlj)", () => {
		assert.equal(p.parse("Ku̱su̱u̱ku̱lu̱lu̱wa 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tlj)", () => {
		const samples = [
			"Ku̱su̱u̱ku̱lu̱lu̱wa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tlj)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tlj)", () => {
		const samples = [
			"Matayo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tlj)", () => {
		assert.equal(p.parse("Maliko 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tlj)", () => {
		const samples = [
			"Maliko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tlj)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tlj)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tlj)", () => {
		assert.equal(p.parse("1 Yohaana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohaana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tlj)", () => {
		const samples = [
			"1 Yohaana 1:1",
			"1. Yohaana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tlj)", () => {
		assert.equal(p.parse("2 Yohaana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohaana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tlj)", () => {
		const samples = [
			"2 Yohaana 1:1",
			"2. Yohaana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tlj)", () => {
		assert.equal(p.parse("3 Yohaana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohaana 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tlj)", () => {
		const samples = [
			"3 Yohaana 1:1",
			"3. Yohaana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tlj)", () => {
		assert.equal(p.parse("Yohaana 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tlj)", () => {
		const samples = [
			"Yohaana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tlj)", () => {
		assert.equal(p.parse("Bikoluwa 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tlj)", () => {
		const samples = [
			"Bikoluwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tlj)", () => {
		assert.equal(p.parse("Balooma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tlj)", () => {
		const samples = [
			"Balooma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tlj)", () => {
		assert.equal(p.parse("1 Bakoli̱nto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bakoli̱nto 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tlj)", () => {
		const samples = [
			"1 Bakoli̱nto 1:1",
			"1. Bakoli̱nto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tlj)", () => {
		assert.equal(p.parse("2 Bakoli̱nto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bakoli̱nto 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tlj)", () => {
		const samples = [
			"2 Bakoli̱nto 1:1",
			"2. Bakoli̱nto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tlj)", () => {
		assert.equal(p.parse("Bakolosaai̱ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tlj)", () => {
		const samples = [
			"Bakolosaai̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tlj)", () => {
		assert.equal(p.parse("Bagalati̱ya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tlj)", () => {
		const samples = [
			"Bagalati̱ya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tlj)", () => {
		assert.equal(p.parse("Beefeeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tlj)", () => {
		const samples = [
			"Beefeeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tlj)", () => {
		assert.equal(p.parse("Bafi̱li̱pi̱ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tlj)", () => {
		const samples = [
			"Bafi̱li̱pi̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tlj)", () => {
		assert.equal(p.parse("1 Batesolonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Batesolonika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tlj)", () => {
		const samples = [
			"1 Batesolonika 1:1",
			"1. Batesolonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tlj)", () => {
		assert.equal(p.parse("2 Batesolonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Batesolonika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tlj)", () => {
		const samples = [
			"2 Batesolonika 1:1",
			"2. Batesolonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tlj)", () => {
		assert.equal(p.parse("1 Ti̱mi̱seewa 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti̱mi̱seewa 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tlj)", () => {
		const samples = [
			"1 Ti̱mi̱seewa 1:1",
			"1. Ti̱mi̱seewa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tlj)", () => {
		assert.equal(p.parse("2 Ti̱mi̱seewa 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti̱mi̱seewa 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tlj)", () => {
		const samples = [
			"2 Ti̱mi̱seewa 1:1",
			"2. Ti̱mi̱seewa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tlj)", () => {
		assert.equal(p.parse("Ti̱to 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tlj)", () => {
		const samples = [
			"Ti̱to 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tlj)", () => {
		assert.equal(p.parse("Fi̱li̱mooni̱ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tlj)", () => {
		const samples = [
			"Fi̱li̱mooni̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tlj)", () => {
		assert.equal(p.parse("Bahebbulaayo 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tlj)", () => {
		const samples = [
			"Bahebbulaayo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tlj)", () => {
		assert.equal(p.parse("Yakobbo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tlj)", () => {
		const samples = [
			"Yakobbo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tlj)", () => {
		assert.equal(p.parse("1 Peetelo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peetelo 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tlj)", () => {
		const samples = [
			"1 Peetelo 1:1",
			"1. Peetelo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tlj)", () => {
		assert.equal(p.parse("2 Peetelo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peetelo 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tlj)", () => {
		const samples = [
			"2 Peetelo 1:1",
			"2. Peetelo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tlj)", () => {
		assert.equal(p.parse("Yu̱da 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tlj)", () => {
		const samples = [
			"Yu̱da 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tlj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tlj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohaana - 3 Yohaana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohaana – 3 Yohaana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohaana — 3 Yohaana").osis(), "1John.1-3John.1");
	});
});
