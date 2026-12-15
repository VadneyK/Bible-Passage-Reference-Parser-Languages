import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gbm.js";

describe("Localized book Rev (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gbm)", () => {
		assert.equal(p.parse("प्रकाशित वाक्य 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("दिब्य दरस 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकाशित 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gbm)", () => {
		const samples = [
			"प्रकाशित वाक्य 1:1",
			"दिब्य दरस 1:1",
			"प्रकाशित 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gbm)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gbm)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gbm)", () => {
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मरक 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gbm)", () => {
		const samples = [
			"मरकुस 1:1",
			"मरक 1:1",
			"मर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gbm)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gbm)", () => {
		const samples = [
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gbm)", () => {
		assert.equal(p.parse("1 यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूह 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gbm)", () => {
		const samples = [
			"1 यूहन्‍ना 1:1",
			"1 यूहन्ना 1:1",
			"1 यूह 1:1",
			"1. यूहन्‍ना 1:1",
			"1. यूहन्ना 1:1",
			"1. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gbm)", () => {
		assert.equal(p.parse("2 यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूह 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gbm)", () => {
		const samples = [
			"2 यूहन्‍ना 1:1",
			"2 यूहन्ना 1:1",
			"2 यूह 1:1",
			"2. यूहन्‍ना 1:1",
			"2. यूहन्ना 1:1",
			"2. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gbm)", () => {
		assert.equal(p.parse("3 यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूह 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूह 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gbm)", () => {
		const samples = [
			"3 यूहन्‍ना 1:1",
			"3 यूहन्ना 1:1",
			"3 यूह 1:1",
			"3. यूहन्‍ना 1:1",
			"3. यूहन्ना 1:1",
			"3. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gbm)", () => {
		assert.equal(p.parse("यूहन्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूहन्ना 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gbm)", () => {
		const samples = [
			"यूहन्‍ना 1:1",
			"यूहन्ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gbm)", () => {
		assert.equal(p.parse("प्रेरितों के काम 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("खास चेलों 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरितों 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("खास चे 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gbm)", () => {
		const samples = [
			"प्रेरितों के काम 1:1",
			"खास चेलों 1:1",
			"प्रेरितों 1:1",
			"खास चे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gbm)", () => {
		assert.equal(p.parse("रोमियों 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमि 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gbm)", () => {
		const samples = [
			"रोमियों 1:1",
			"रोमि 1:1",
			"रोमी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gbm)", () => {
		assert.equal(p.parse("1 कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरिन्थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरि 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gbm)", () => {
		const samples = [
			"1 कुरिन्थियों 1:1",
			"1 कुरिन्थि 1:1",
			"1 कुरि 1:1",
			"1. कुरिन्थियों 1:1",
			"1. कुरिन्थि 1:1",
			"1. कुरि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gbm)", () => {
		assert.equal(p.parse("2 कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरिन्थि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्थि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरि 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gbm)", () => {
		const samples = [
			"2 कुरिन्थियों 1:1",
			"2 कुरिन्थि 1:1",
			"2 कुरि 1:1",
			"2. कुरिन्थियों 1:1",
			"2. कुरिन्थि 1:1",
			"2. कुरि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gbm)", () => {
		assert.equal(p.parse("कुलुस्सियों 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलुसी 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलु 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gbm)", () => {
		const samples = [
			"कुलुस्सियों 1:1",
			"कुलुसी 1:1",
			"कुलु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gbm)", () => {
		assert.equal(p.parse("गलातियों 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलाति 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गल 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gbm)", () => {
		const samples = [
			"गलातियों 1:1",
			"गलाति 1:1",
			"गल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gbm)", () => {
		assert.equal(p.parse("इफिसियों 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफिसुस 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gbm)", () => {
		const samples = [
			"इफिसियों 1:1",
			"इफिसुस 1:1",
			"इफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gbm)", () => {
		assert.equal(p.parse("फिलिप्पियों 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gbm)", () => {
		const samples = [
			"फिलिप्पियों 1:1",
			"फिलिप्पी 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gbm)", () => {
		assert.equal(p.parse("1 थिस्सलुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्सलुनीकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्सलुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्सलुनीकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्स 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gbm)", () => {
		const samples = [
			"1 थिस्सलुनीकियों 1:1",
			"1 थिस्सलुनीकी 1:1",
			"1 थिस्स 1:1",
			"1. थिस्सलुनीकियों 1:1",
			"1. थिस्सलुनीकी 1:1",
			"1. थिस्स 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gbm)", () => {
		assert.equal(p.parse("2 थिस्सलुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्सलुनीकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्स 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्सलुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्सलुनीकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्स 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gbm)", () => {
		const samples = [
			"2 थिस्सलुनीकियों 1:1",
			"2 थिस्सलुनीकी 1:1",
			"2 थिस्स 1:1",
			"2. थिस्सलुनीकियों 1:1",
			"2. थिस्सलुनीकी 1:1",
			"2. थिस्स 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gbm)", () => {
		assert.equal(p.parse("1 तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमुथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमु 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमुथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमु 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gbm)", () => {
		const samples = [
			"1 तीमुथियुस 1:1",
			"1 तीमुथि 1:1",
			"1 तीमु 1:1",
			"1. तीमुथियुस 1:1",
			"1. तीमुथि 1:1",
			"1. तीमु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gbm)", () => {
		assert.equal(p.parse("2 तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीमुथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीमु 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमुथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमु 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gbm)", () => {
		const samples = [
			"2 तीमुथियुस 1:1",
			"2 तीमुथि 1:1",
			"2 तीमु 1:1",
			"2. तीमुथियुस 1:1",
			"2. तीमुथि 1:1",
			"2. तीमु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gbm)", () => {
		assert.equal(p.parse("तीतुस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतु 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gbm)", () => {
		const samples = [
			"तीतुस 1:1",
			"तीतु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gbm)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gbm)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gbm)", () => {
		assert.equal(p.parse("इब्रानियों 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्रानी 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्रा 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gbm)", () => {
		const samples = [
			"इब्रानियों 1:1",
			"इब्रानी 1:1",
			"इब्रा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gbm)", () => {
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकू 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gbm)", () => {
		const samples = [
			"याकूब 1:1",
			"याकू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gbm)", () => {
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gbm)", () => {
		const samples = [
			"1 पतरस 1:1",
			"1 पत 1:1",
			"1. पतरस 1:1",
			"1. पत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gbm)", () => {
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gbm)", () => {
		const samples = [
			"2 पतरस 1:1",
			"2 पत 1:1",
			"2. पतरस 1:1",
			"2. पत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gbm)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gbm)", () => {
		const samples = [
			"यहूदा 1:1",
			"यहू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gbm)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यूहन्‍ना - 3 यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यूहन्‍ना – 3 यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यूहन्‍ना — 3 यूहन्‍ना").osis(), "1John.1-3John.1");
	});
});
