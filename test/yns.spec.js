import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/yns.js";

describe("Localized book Rev (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (yns)", () => {
		assert.equal(p.parse("Imɛɛy 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Imɛ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (yns)", () => {
		const samples = [
			"Imɛɛy 1:1",
			"Imɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (yns)", () => {
		assert.equal(p.parse("Màtay 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Màt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (yns)", () => {
		const samples = [
			"Màtay 1:1",
			"Màt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (yns)", () => {
		assert.equal(p.parse("Malakɔ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mlk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (yns)", () => {
		const samples = [
			"Malakɔ 1:1",
			"Mlk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (yns)", () => {
		assert.equal(p.parse("Lukà 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (yns)", () => {
		const samples = [
			"Lukà 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (yns)", () => {
		assert.equal(p.parse("1Yw 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ywan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ywan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (yns)", () => {
		const samples = [
			"1Yw 1:1",
			"1 Ywan 1:1",
			"1. Ywan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (yns)", () => {
		assert.equal(p.parse("2Yw 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ywan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ywan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (yns)", () => {
		const samples = [
			"2Yw 1:1",
			"2 Ywan 1:1",
			"2. Ywan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (yns)", () => {
		assert.equal(p.parse("3 Ywan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yw 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (yns)", () => {
		const samples = [
			"3 Ywan 1:1",
			"3Yw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (yns)", () => {
		assert.equal(p.parse("Ywan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ywn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (yns)", () => {
		const samples = [
			"Ywan 1:1",
			"Ywn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (yns)", () => {
		assert.equal(p.parse("Isal 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ian 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (yns)", () => {
		const samples = [
			"Isal 1:1",
			"Ian 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (yns)", () => {
		assert.equal(p.parse("Lɔmà 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lɔm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (yns)", () => {
		const samples = [
			"Lɔmà 1:1",
			"Lɔm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (yns)", () => {
		assert.equal(p.parse("1 Bàkɔlintɔ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bàkɔlintɔ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kɔ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (yns)", () => {
		const samples = [
			"1 Bàkɔlintɔ 1:1",
			"1. Bàkɔlintɔ 1:1",
			"1Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (yns)", () => {
		assert.equal(p.parse("2 Bàkɔlintɔ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bàkɔlintɔ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kɔ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (yns)", () => {
		const samples = [
			"2 Bàkɔlintɔ 1:1",
			"2. Bàkɔlintɔ 1:1",
			"2Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (yns)", () => {
		assert.equal(p.parse("Kɔlɔsay 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kɔl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (yns)", () => {
		const samples = [
			"Kɔlɔsay 1:1",
			"Kɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (yns)", () => {
		assert.equal(p.parse("Ngalàtyà 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Nga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (yns)", () => {
		const samples = [
			"Ngalàtyà 1:1",
			"Nga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (yns)", () => {
		assert.equal(p.parse("Ɛfɛsɔ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (yns)", () => {
		const samples = [
			"Ɛfɛsɔ 1:1",
			"Ɛfɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (yns)", () => {
		assert.equal(p.parse("Filipo 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (yns)", () => {
		const samples = [
			"Filipo 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (yns)", () => {
		assert.equal(p.parse("1 Tɛsalɔnikà 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsalɔnikà 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tɛ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (yns)", () => {
		const samples = [
			"1 Tɛsalɔnikà 1:1",
			"1. Tɛsalɔnikà 1:1",
			"1Tɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (yns)", () => {
		assert.equal(p.parse("2 Tɛsalɔnikà 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsalɔnikà 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tɛ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (yns)", () => {
		const samples = [
			"2 Tɛsalɔnikà 1:1",
			"2. Tɛsalɔnikà 1:1",
			"2Tɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (yns)", () => {
		assert.equal(p.parse("1 Tumàtɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tumàtɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (yns)", () => {
		const samples = [
			"1 Tumàtɛ 1:1",
			"1. Tumàtɛ 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (yns)", () => {
		assert.equal(p.parse("2 Tumàtɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tumàtɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (yns)", () => {
		const samples = [
			"2 Tumàtɛ 1:1",
			"2. Tumàtɛ 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (yns)", () => {
		assert.equal(p.parse("Titɔ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (yns)", () => {
		const samples = [
			"Titɔ 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (yns)", () => {
		assert.equal(p.parse("Filemɔ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (yns)", () => {
		const samples = [
			"Filemɔ 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (yns)", () => {
		assert.equal(p.parse("Ɛbɛlyɔ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ɛbɛ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (yns)", () => {
		const samples = [
			"Ɛbɛlyɔ 1:1",
			"Ɛbɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (yns)", () => {
		assert.equal(p.parse("Zyak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Zya 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (yns)", () => {
		const samples = [
			"Zyak 1:1",
			"Zya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (yns)", () => {
		assert.equal(p.parse("1 Petɔlà 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petɔlà 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (yns)", () => {
		const samples = [
			"1 Petɔlà 1:1",
			"1. Petɔlà 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (yns)", () => {
		assert.equal(p.parse("2 Petɔlà 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petɔlà 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (yns)", () => {
		const samples = [
			"2 Petɔlà 1:1",
			"2. Petɔlà 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (yns)", () => {
		assert.equal(p.parse("Yude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (yns)", () => {
		const samples = [
			"Yude 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (yns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (yns)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yw - 3 Ywan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yw – 3 Ywan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yw — 3 Ywan").osis(), "1John.1-3John.1");
	});
});
