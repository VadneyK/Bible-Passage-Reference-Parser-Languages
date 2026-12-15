import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kfs.js";

describe("Localized book Rev (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kfs)", () => {
		assert.equal(p.parse("प्रकाशितवाक्य 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रका. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kfs)", () => {
		const samples = [
			"प्रकाशितवाक्य 1:1",
			"प्रका. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kfs)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kfs)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kfs)", () => {
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kfs)", () => {
		const samples = [
			"मरकुस 1:1",
			"मर. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kfs)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kfs)", () => {
		const samples = [
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kfs)", () => {
		assert.equal(p.parse("1 यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूह. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूह. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kfs)", () => {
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
describe("Localized book 2John (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kfs)", () => {
		assert.equal(p.parse("2 यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूह. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूह. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kfs)", () => {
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
describe("Localized book 3John (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kfs)", () => {
		assert.equal(p.parse("3 यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूह. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूह. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kfs)", () => {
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
describe("Localized book John (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kfs)", () => {
		assert.equal(p.parse("यूहन्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूह. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kfs)", () => {
		const samples = [
			"यूहन्ना 1:1",
			"यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kfs)", () => {
		assert.equal(p.parse("प्रेरितां 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरि. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kfs)", () => {
		const samples = [
			"प्रेरितां 1:1",
			"प्रेरि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kfs)", () => {
		assert.equal(p.parse("रोमियो 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमी. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kfs)", () => {
		const samples = [
			"रोमियो 1:1",
			"रोमी. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kfs)", () => {
		assert.equal(p.parse("1 कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरि. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरि. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kfs)", () => {
		const samples = [
			"1 कुरिन्थियों 1:1",
			"1 कुरि. 1:1",
			"1. कुरिन्थियों 1:1",
			"1. कुरि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kfs)", () => {
		assert.equal(p.parse("2 कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरि. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरि. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kfs)", () => {
		const samples = [
			"2 कुरिन्थियों 1:1",
			"2 कुरि. 1:1",
			"2. कुरिन्थियों 1:1",
			"2. कुरि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kfs)", () => {
		assert.equal(p.parse("कुलुस्सियां 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलु. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kfs)", () => {
		const samples = [
			"कुलुस्सियां 1:1",
			"कुलु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kfs)", () => {
		assert.equal(p.parse("गलातियां 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kfs)", () => {
		const samples = [
			"गलातियां 1:1",
			"गला. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kfs)", () => {
		assert.equal(p.parse("इफिसियां 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफि. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kfs)", () => {
		const samples = [
			"इफिसियां 1:1",
			"इफि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kfs)", () => {
		assert.equal(p.parse("फिलिप्पियां 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kfs)", () => {
		const samples = [
			"फिलिप्पियां 1:1",
			"फिलि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kfs)", () => {
		assert.equal(p.parse("1 थिस्सलुनीकियां 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्स. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्सलुनीकियां 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्स. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kfs)", () => {
		const samples = [
			"1 थिस्सलुनीकियां 1:1",
			"1 थिस्स. 1:1",
			"1. थिस्सलुनीकियां 1:1",
			"1. थिस्स. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kfs)", () => {
		assert.equal(p.parse("2 थिस्सलुनीकियां 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्स. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्सलुनीकियां 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्स. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kfs)", () => {
		const samples = [
			"2 थिस्सलुनीकियां 1:1",
			"2 थिस्स. 1:1",
			"2. थिस्सलुनीकियां 1:1",
			"2. थिस्स. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kfs)", () => {
		assert.equal(p.parse("1 तिमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमु. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमु. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kfs)", () => {
		const samples = [
			"1 तिमुथियुस 1:1",
			"1 तिमु. 1:1",
			"1. तिमुथियुस 1:1",
			"1. तिमु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kfs)", () => {
		assert.equal(p.parse("2 तिमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमु. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमु. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kfs)", () => {
		const samples = [
			"2 तिमुथियुस 1:1",
			"2 तिमु. 1:1",
			"2. तिमुथियुस 1:1",
			"2. तिमु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kfs)", () => {
		assert.equal(p.parse("तीतु. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतुस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kfs)", () => {
		const samples = [
			"तीतु. 1:1",
			"तीतुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kfs)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kfs)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kfs)", () => {
		assert.equal(p.parse("इब्रानियों 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्रा. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kfs)", () => {
		const samples = [
			"इब्रानियों 1:1",
			"इब्रा. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kfs)", () => {
		assert.equal(p.parse("याकू. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kfs)", () => {
		const samples = [
			"याकू. 1:1",
			"याकूब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kfs)", () => {
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kfs)", () => {
		const samples = [
			"1 पतरस 1:1",
			"1 पत. 1:1",
			"1. पतरस 1:1",
			"1. पत. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kfs)", () => {
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kfs)", () => {
		const samples = [
			"2 पतरस 1:1",
			"2 पत. 1:1",
			"2. पतरस 1:1",
			"2. पत. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kfs)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kfs)", () => {
		const samples = [
			"यहूदा 1:1",
			"यहू. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kfs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kfs)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यूहन्ना - 3 यूहन्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यूहन्ना – 3 यूहन्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यूहन्ना — 3 यूहन्ना").osis(), "1John.1-3John.1");
	});
});
