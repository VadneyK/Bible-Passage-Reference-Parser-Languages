import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/esg.js";

describe("Localized book Rev (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (esg)", () => {
		assert.equal(p.parse("पेन हुपिस्‍ता पोल्‍लें 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (esg)", () => {
		const samples = [
			"पेन हुपिस्‍ता पोल्‍लें 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (esg)", () => {
		assert.equal(p.parse("मत्‍तयाल 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (esg)", () => {
		const samples = [
			"मत्‍तयाल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (esg)", () => {
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (esg)", () => {
		const samples = [
			"मरकुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (esg)", () => {
		assert.equal(p.parse("लूकाल 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (esg)", () => {
		const samples = [
			"लूकाल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (esg)", () => {
		assert.equal(p.parse("1 योहान 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. योहान 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (esg)", () => {
		const samples = [
			"1 योहान 1:1",
			"1. योहान 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (esg)", () => {
		assert.equal(p.parse("2 योहान 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. योहान 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (esg)", () => {
		const samples = [
			"2 योहान 1:1",
			"2. योहान 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (esg)", () => {
		assert.equal(p.parse("3 योहान 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. योहान 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (esg)", () => {
		const samples = [
			"3 योहान 1:1",
			"3. योहान 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (esg)", () => {
		assert.equal(p.parse("योहान 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (esg)", () => {
		const samples = [
			"योहान 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (esg)", () => {
		assert.equal(p.parse("प्रेरितुल्‍कुना कबाह्‍क 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (esg)", () => {
		const samples = [
			"प्रेरितुल्‍कुना कबाह्‍क 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (esg)", () => {
		assert.equal(p.parse("रोम 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (esg)", () => {
		const samples = [
			"रोम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (esg)", () => {
		assert.equal(p.parse("1 कुरेंति 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरेंति 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (esg)", () => {
		const samples = [
			"1 कुरेंति 1:1",
			"1. कुरेंति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (esg)", () => {
		assert.equal(p.parse("2 कुरेंति 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरेंति 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (esg)", () => {
		const samples = [
			"2 कुरेंति 1:1",
			"2. कुरेंति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (esg)", () => {
		assert.equal(p.parse("कुलुसि 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (esg)", () => {
		const samples = [
			"कुलुसि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (esg)", () => {
		assert.equal(p.parse("गलातिया 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (esg)", () => {
		const samples = [
			"गलातिया 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (esg)", () => {
		assert.equal(p.parse("इपीसि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (esg)", () => {
		const samples = [
			"इपीसि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (esg)", () => {
		assert.equal(p.parse("पिलिपिया 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (esg)", () => {
		const samples = [
			"पिलिपिया 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (esg)", () => {
		assert.equal(p.parse("1 तेसलोनि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. तेसलोनि 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (esg)", () => {
		const samples = [
			"1 तेसलोनि 1:1",
			"1. तेसलोनि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (esg)", () => {
		assert.equal(p.parse("2 तेसलोनि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. तेसलोनि 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (esg)", () => {
		const samples = [
			"2 तेसलोनि 1:1",
			"2. तेसलोनि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (esg)", () => {
		assert.equal(p.parse("1 तिमोति 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमोति 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (esg)", () => {
		const samples = [
			"1 तिमोति 1:1",
			"1. तिमोति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (esg)", () => {
		assert.equal(p.parse("2 तिमोति 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमोति 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (esg)", () => {
		const samples = [
			"2 तिमोति 1:1",
			"2. तिमोति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (esg)", () => {
		assert.equal(p.parse("तीतु 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (esg)", () => {
		const samples = [
			"तीतु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (esg)", () => {
		assert.equal(p.parse("पिलेमोन 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (esg)", () => {
		const samples = [
			"पिलेमोन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (esg)", () => {
		assert.equal(p.parse("इब्रि 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (esg)", () => {
		const samples = [
			"इब्रि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (esg)", () => {
		assert.equal(p.parse("याकोब 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (esg)", () => {
		const samples = [
			"याकोब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (esg)", () => {
		assert.equal(p.parse("1 पत्रु 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत्रु 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (esg)", () => {
		const samples = [
			"1 पत्रु 1:1",
			"1. पत्रु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (esg)", () => {
		assert.equal(p.parse("2 पत्रु 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत्रु 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (esg)", () => {
		const samples = [
			"2 पत्रु 1:1",
			"2. पत्रु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (esg)", () => {
		assert.equal(p.parse("यहुदा 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (esg)", () => {
		const samples = [
			"यहुदा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (esg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (esg)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 योहान - 3 योहान").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 योहान – 3 योहान").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 योहान — 3 योहान").osis(), "1John.1-3John.1");
	});
});
