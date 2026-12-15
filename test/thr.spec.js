import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/thr.js";

describe("Localized book Rev (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (thr)", () => {
		assert.equal(p.parse("प्रकासितवाक्य 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रका. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकाश 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (thr)", () => {
		const samples = [
			"प्रकासितवाक्य 1:1",
			"प्रका. 1:1",
			"प्रकाश 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (thr)", () => {
		assert.equal(p.parse("मत्ती. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (thr)", () => {
		const samples = [
			"मत्ती. 1:1",
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (thr)", () => {
		assert.equal(p.parse("मर्कूस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्क. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (thr)", () => {
		const samples = [
			"मर्कूस 1:1",
			"मरकुस 1:1",
			"मर्क. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (thr)", () => {
		assert.equal(p.parse("लूक. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (thr)", () => {
		const samples = [
			"लूक. 1:1",
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (thr)", () => {
		assert.equal(p.parse("1 यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूह. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूह. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (thr)", () => {
		const samples = [
			"1 यूहन्ना 1:1",
			"1 यूह. 1:1",
			"1. यूहन्ना 1:1",
			"1. यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (thr)", () => {
		assert.equal(p.parse("2 यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूह. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूह. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (thr)", () => {
		const samples = [
			"2 यूहन्ना 1:1",
			"2 यूह. 1:1",
			"2. यूहन्ना 1:1",
			"2. यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (thr)", () => {
		assert.equal(p.parse("3 यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूह. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूह. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (thr)", () => {
		const samples = [
			"3 यूहन्ना 1:1",
			"3 यूह. 1:1",
			"3. यूहन्ना 1:1",
			"3. यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (thr)", () => {
		assert.equal(p.parse("यूहन्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूह. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (thr)", () => {
		const samples = [
			"यूहन्ना 1:1",
			"यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (thr)", () => {
		assert.equal(p.parse("प्रेरितो 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरित 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रे. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (thr)", () => {
		const samples = [
			"प्रेरितो 1:1",
			"प्रेरित 1:1",
			"प्रे. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (thr)", () => {
		assert.equal(p.parse("रोमियों 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोम. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (thr)", () => {
		const samples = [
			"रोमियों 1:1",
			"रोम. 1:1",
			"रोमी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (thr)", () => {
		assert.equal(p.parse("1 कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कोर. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोर. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (thr)", () => {
		const samples = [
			"1 कुरिन्थियों 1:1",
			"1 कोरिन्थी 1:1",
			"1 कोर. 1:1",
			"1. कुरिन्थियों 1:1",
			"1. कोरिन्थी 1:1",
			"1. कोर. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (thr)", () => {
		assert.equal(p.parse("2 कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कोरिन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कोर. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोरिन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोर. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (thr)", () => {
		const samples = [
			"2 कुरिन्थियों 1:1",
			"2 कोरिन्थी 1:1",
			"2 कोर. 1:1",
			"2. कुरिन्थियों 1:1",
			"2. कोरिन्थी 1:1",
			"2. कोर. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (thr)", () => {
		assert.equal(p.parse("कुलुस्सियों 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कलस्सी 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कल. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (thr)", () => {
		const samples = [
			"कुलुस्सियों 1:1",
			"कलस्सी 1:1",
			"कल. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (thr)", () => {
		assert.equal(p.parse("गलातियों 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलाती 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (thr)", () => {
		const samples = [
			"गलातियों 1:1",
			"गलाती 1:1",
			"गला. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (thr)", () => {
		assert.equal(p.parse("इफिसियों 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफिसी 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफि. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (thr)", () => {
		const samples = [
			"इफिसियों 1:1",
			"एफिसी 1:1",
			"एफि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (thr)", () => {
		assert.equal(p.parse("फिलिप्पियों 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (thr)", () => {
		const samples = [
			"फिलिप्पियों 1:1",
			"फिलिप्पी 1:1",
			"फिलि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (thr)", () => {
		assert.equal(p.parse("1 थिस्सलुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थेस. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्सलुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेस. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (thr)", () => {
		const samples = [
			"1 थिस्सलुनीकियों 1:1",
			"1 थेसलोनिकी 1:1",
			"1 थेस. 1:1",
			"1. थिस्सलुनीकियों 1:1",
			"1. थेसलोनिकी 1:1",
			"1. थेस. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (thr)", () => {
		assert.equal(p.parse("2 थिस्सलुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थेस. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्सलुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थेस. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (thr)", () => {
		const samples = [
			"2 थिस्सलुनीकियों 1:1",
			"2 थेसलोनिकी 1:1",
			"2 थेस. 1:1",
			"2. थिस्सलुनीकियों 1:1",
			"2. थेसलोनिकी 1:1",
			"2. थेस. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (thr)", () => {
		assert.equal(p.parse("1 तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमो. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमो. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (thr)", () => {
		const samples = [
			"1 तीमुथियुस 1:1",
			"1 तिमोथी 1:1",
			"1 तिमो. 1:1",
			"1. तीमुथियुस 1:1",
			"1. तिमोथी 1:1",
			"1. तिमो. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (thr)", () => {
		assert.equal(p.parse("2 तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमो. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमो. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (thr)", () => {
		const samples = [
			"2 तीमुथियुस 1:1",
			"2 तिमोथी 1:1",
			"2 तिमो. 1:1",
			"2. तीमुथियुस 1:1",
			"2. तिमोथी 1:1",
			"2. तिमो. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (thr)", () => {
		assert.equal(p.parse("तीतुस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीत. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (thr)", () => {
		const samples = [
			"तीतुस 1:1",
			"तीत. 1:1",
			"तीतस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (thr)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (thr)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (thr)", () => {
		assert.equal(p.parse("इब्रानियों 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("हिब्रू. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("हिब्रू 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (thr)", () => {
		const samples = [
			"इब्रानियों 1:1",
			"हिब्रू. 1:1",
			"हिब्रू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (thr)", () => {
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याक. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (thr)", () => {
		const samples = [
			"याकूब 1:1",
			"याक. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (thr)", () => {
		assert.equal(p.parse("1 पत्रु. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत्रु. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतरस 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (thr)", () => {
		const samples = [
			"1 पत्रु. 1:1",
			"1 पत्रुस 1:1",
			"1 पतरस 1:1",
			"1. पत्रु. 1:1",
			"1. पत्रुस 1:1",
			"1. पतरस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (thr)", () => {
		assert.equal(p.parse("2 पत्रु. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत्रु. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतरस 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (thr)", () => {
		const samples = [
			"2 पत्रु. 1:1",
			"2 पत्रुस 1:1",
			"2 पतरस 1:1",
			"2. पत्रु. 1:1",
			"2. पत्रुस 1:1",
			"2. पतरस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (thr)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (thr)", () => {
		const samples = [
			"यहूदा 1:1",
			"यहू. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (thr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (thr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यूहन्ना - 3 यूहन्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यूहन्ना – 3 यूहन्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यूहन्ना — 3 यूहन्ना").osis(), "1John.1-3John.1");
	});
});
