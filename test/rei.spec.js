import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/rei.js";

describe("Localized book Rev (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (rei)", () => {
		assert.equal(p.parse("ప్రకటన 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (rei)", () => {
		const samples = [
			"ప్రకటన 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (rei)", () => {
		assert.equal(p.parse("మత్తయి 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (rei)", () => {
		const samples = [
			"మత్తయి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (rei)", () => {
		assert.equal(p.parse("1 యోహాను 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. యోహాను 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (rei)", () => {
		const samples = [
			"1 యోహాను 1:1",
			"1. యోహాను 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (rei)", () => {
		assert.equal(p.parse("2 యోహాను 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. యోహాను 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (rei)", () => {
		const samples = [
			"2 యోహాను 1:1",
			"2. యోహాను 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (rei)", () => {
		assert.equal(p.parse("3 యోహాను 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. యోహాను 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (rei)", () => {
		const samples = [
			"3 యోహాను 1:1",
			"3. యోహాను 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (rei)", () => {
		assert.equal(p.parse("1 కొరింది 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. కొరింది 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (rei)", () => {
		const samples = [
			"1 కొరింది 1:1",
			"1. కొరింది 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (rei)", () => {
		assert.equal(p.parse("2 కొరింది 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. కొరింది 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (rei)", () => {
		const samples = [
			"2 కొరింది 1:1",
			"2. కొరింది 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (rei)", () => {
		assert.equal(p.parse("కొలస్సీ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (rei)", () => {
		const samples = [
			"కొలస్సీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (rei)", () => {
		assert.equal(p.parse("గలతీ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (rei)", () => {
		const samples = [
			"గలతీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (rei)", () => {
		assert.equal(p.parse("ఎపేసీ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (rei)", () => {
		const samples = [
			"ఎపేసీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (rei)", () => {
		assert.equal(p.parse("పిలిప్పీ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (rei)", () => {
		const samples = [
			"పిలిప్పీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (rei)", () => {
		assert.equal(p.parse("1 తెస్సలొని 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. తెస్సలొని 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (rei)", () => {
		const samples = [
			"1 తెస్సలొని 1:1",
			"1. తెస్సలొని 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (rei)", () => {
		assert.equal(p.parse("2 తెస్సలొని 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. తెస్సలొని 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (rei)", () => {
		const samples = [
			"2 తెస్సలొని 1:1",
			"2. తెస్సలొని 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (rei)", () => {
		assert.equal(p.parse("1 తిమోతి 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. తిమోతి 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (rei)", () => {
		const samples = [
			"1 తిమోతి 1:1",
			"1. తిమోతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (rei)", () => {
		assert.equal(p.parse("2 తిమోతి 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. తిమోతి 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (rei)", () => {
		const samples = [
			"2 తిమోతి 1:1",
			"2. తిమోతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (rei)", () => {
		assert.equal(p.parse("తీతు 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (rei)", () => {
		const samples = [
			"తీతు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (rei)", () => {
		assert.equal(p.parse("ఫిలేమోను 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (rei)", () => {
		const samples = [
			"ఫిలేమోను 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (rei)", () => {
		assert.equal(p.parse("హెబ్రీ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (rei)", () => {
		const samples = [
			"హెబ్రీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (rei)", () => {
		assert.equal(p.parse("యూదా 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (rei)", () => {
		const samples = [
			"యూదా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (rei)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (rei)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 యోహాను - 3 యోహాను").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 యోహాను – 3 యోహాను").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 యోహాను — 3 యోహాను").osis(), "1John.1-3John.1");
	});
});
