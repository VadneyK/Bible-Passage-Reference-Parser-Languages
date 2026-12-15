import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tdg.js";

describe("Localized book Rev (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tdg)", () => {
		assert.equal(p.parse("प्रकास 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tdg)", () => {
		const samples = [
			"प्रकास 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tdg)", () => {
		assert.equal(p.parse("मत्‍ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tdg)", () => {
		const samples = [
			"मत्‍ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tdg)", () => {
		assert.equal(p.parse("मर्‌कुस् 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tdg)", () => {
		const samples = [
			"मर्‌कुस् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tdg)", () => {
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tdg)", () => {
		const samples = [
			"लुका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tdg)", () => {
		assert.equal(p.parse("१ युहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युहन्‍ना 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tdg)", () => {
		const samples = [
			"१ युहन्‍ना 1:1",
			"१. युहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tdg)", () => {
		assert.equal(p.parse("२ युहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युहन्‍ना 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tdg)", () => {
		const samples = [
			"२ युहन्‍ना 1:1",
			"२. युहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tdg)", () => {
		assert.equal(p.parse("३ युहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. युहन्‍ना 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tdg)", () => {
		const samples = [
			"३ युहन्‍ना 1:1",
			"३. युहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tdg)", () => {
		assert.equal(p.parse("युहन्‍ना 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tdg)", () => {
		const samples = [
			"युहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tdg)", () => {
		assert.equal(p.parse("प्रेरीत् 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tdg)", () => {
		const samples = [
			"प्रेरीत् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tdg)", () => {
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tdg)", () => {
		const samples = [
			"रोमी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tdg)", () => {
		assert.equal(p.parse("१ कोरीन्‍थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरीन्‍थी 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tdg)", () => {
		const samples = [
			"१ कोरीन्‍थी 1:1",
			"१. कोरीन्‍थी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tdg)", () => {
		assert.equal(p.parse("२ कोरीन्‍थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरीन्‍थी 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tdg)", () => {
		const samples = [
			"२ कोरीन्‍थी 1:1",
			"२. कोरीन्‍थी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tdg)", () => {
		assert.equal(p.parse("कलस्‍सी 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tdg)", () => {
		const samples = [
			"कलस्‍सी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tdg)", () => {
		assert.equal(p.parse("गलाती 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tdg)", () => {
		const samples = [
			"गलाती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tdg)", () => {
		assert.equal(p.parse("एफीसी 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tdg)", () => {
		const samples = [
			"एफीसी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tdg)", () => {
		assert.equal(p.parse("फीलीप्‍पी 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tdg)", () => {
		const samples = [
			"फीलीप्‍पी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tdg)", () => {
		assert.equal(p.parse("१ थेस्‍लोनीकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस्‍लोनीकी 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tdg)", () => {
		const samples = [
			"१ थेस्‍लोनीकी 1:1",
			"१. थेस्‍लोनीकी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tdg)", () => {
		assert.equal(p.parse("२ थेस्‍लोनीकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस्‍लोनीकी 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tdg)", () => {
		const samples = [
			"२ थेस्‍लोनीकी 1:1",
			"२. थेस्‍लोनीकी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tdg)", () => {
		assert.equal(p.parse("१ तीमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तीमोथी 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tdg)", () => {
		const samples = [
			"१ तीमोथी 1:1",
			"१. तीमोथी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tdg)", () => {
		assert.equal(p.parse("२ तीमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तीमोथी 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tdg)", () => {
		const samples = [
			"२ तीमोथी 1:1",
			"२. तीमोथी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tdg)", () => {
		assert.equal(p.parse("तीतस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tdg)", () => {
		const samples = [
			"तीतस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tdg)", () => {
		assert.equal(p.parse("फीलेमोन 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tdg)", () => {
		const samples = [
			"फीलेमोन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tdg)", () => {
		assert.equal(p.parse("हीब्रु 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tdg)", () => {
		const samples = [
			"हीब्रु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tdg)", () => {
		assert.equal(p.parse("याकुब 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tdg)", () => {
		const samples = [
			"याकुब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tdg)", () => {
		assert.equal(p.parse("१ पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्रुस 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tdg)", () => {
		const samples = [
			"१ पत्रुस 1:1",
			"१. पत्रुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tdg)", () => {
		assert.equal(p.parse("२ पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्रुस 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tdg)", () => {
		const samples = [
			"२ पत्रुस 1:1",
			"२. पत्रुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tdg)", () => {
		assert.equal(p.parse("यहुदा 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tdg)", () => {
		const samples = [
			"यहुदा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tdg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tdg)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना - ३ युहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना – ३ युहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना — ३ युहन्‍ना").osis(), "1John.1-3John.1");
	});
});
