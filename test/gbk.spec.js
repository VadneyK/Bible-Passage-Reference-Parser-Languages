import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gbk.js";

describe("Localized book Rev (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gbk)", () => {
		assert.equal(p.parse("प्रकाशित वाक्य 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रका. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gbk)", () => {
		const samples = [
			"प्रकाशित वाक्य 1:1",
			"प्रका. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gbk)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gbk)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gbk)", () => {
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gbk)", () => {
		const samples = [
			"मरकुस 1:1",
			"मर. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gbk)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gbk)", () => {
		const samples = [
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gbk)", () => {
		assert.equal(p.parse("1 यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूह. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूह. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gbk)", () => {
		const samples = [
			"1 यूहन्‍ना 1:1",
			"1 यूह. 1:1",
			"1. यूहन्‍ना 1:1",
			"1. यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gbk)", () => {
		assert.equal(p.parse("2 यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूह. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूह. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gbk)", () => {
		const samples = [
			"2 यूहन्‍ना 1:1",
			"2 यूह. 1:1",
			"2. यूहन्‍ना 1:1",
			"2. यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gbk)", () => {
		assert.equal(p.parse("3 यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूह. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूह. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gbk)", () => {
		const samples = [
			"3 यूहन्‍ना 1:1",
			"3 यूह. 1:1",
			"3. यूहन्‍ना 1:1",
			"3. यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gbk)", () => {
		assert.equal(p.parse("यूहन्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूह. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gbk)", () => {
		const samples = [
			"यूहन्‍ना 1:1",
			"यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gbk)", () => {
		assert.equal(p.parse("चेलै रै कम 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("चेलै. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gbk)", () => {
		const samples = [
			"चेलै रै कम 1:1",
			"चेलै. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gbk)", () => {
		assert.equal(p.parse("रोमियो 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोम. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gbk)", () => {
		const samples = [
			"रोमियो 1:1",
			"रोम. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gbk)", () => {
		assert.equal(p.parse("1 कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरि. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरि. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gbk)", () => {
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
describe("Localized book 2Cor (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gbk)", () => {
		assert.equal(p.parse("2 कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरि. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरि. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gbk)", () => {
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
describe("Localized book Col (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gbk)", () => {
		assert.equal(p.parse("कुलुस्सियों 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलु. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gbk)", () => {
		const samples = [
			"कुलुस्सियों 1:1",
			"कुलु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gbk)", () => {
		assert.equal(p.parse("गलातियों 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gbk)", () => {
		const samples = [
			"गलातियों 1:1",
			"गला. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gbk)", () => {
		assert.equal(p.parse("इफिसियों 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफि. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gbk)", () => {
		const samples = [
			"इफिसियों 1:1",
			"इफि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gbk)", () => {
		assert.equal(p.parse("फिलिप्पियों 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gbk)", () => {
		const samples = [
			"फिलिप्पियों 1:1",
			"फिलि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gbk)", () => {
		assert.equal(p.parse("1 थिस्सलुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्स. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्सलुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्स. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gbk)", () => {
		const samples = [
			"1 थिस्सलुनीकियों 1:1",
			"1 थिस्स. 1:1",
			"1. थिस्सलुनीकियों 1:1",
			"1. थिस्स. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gbk)", () => {
		assert.equal(p.parse("2 थिस्सलुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्स. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्सलुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्स. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gbk)", () => {
		const samples = [
			"2 थिस्सलुनीकियों 1:1",
			"2 थिस्स. 1:1",
			"2. थिस्सलुनीकियों 1:1",
			"2. थिस्स. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gbk)", () => {
		assert.equal(p.parse("1 तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमु. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमु. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gbk)", () => {
		const samples = [
			"1 तीमुथियुस 1:1",
			"1 तीमु. 1:1",
			"1. तीमुथियुस 1:1",
			"1. तीमु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gbk)", () => {
		assert.equal(p.parse("2 तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीमु. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमु. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gbk)", () => {
		const samples = [
			"2 तीमुथियुस 1:1",
			"2 तीमु. 1:1",
			"2. तीमुथियुस 1:1",
			"2. तीमु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gbk)", () => {
		assert.equal(p.parse("तीतु. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतुस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gbk)", () => {
		const samples = [
			"तीतु. 1:1",
			"तीतुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gbk)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gbk)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gbk)", () => {
		assert.equal(p.parse("इब्रानियों 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्रा. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gbk)", () => {
		const samples = [
			"इब्रानियों 1:1",
			"इब्रा. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gbk)", () => {
		assert.equal(p.parse("याकू. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gbk)", () => {
		const samples = [
			"याकू. 1:1",
			"याकूब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gbk)", () => {
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gbk)", () => {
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
describe("Localized book 2Pet (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gbk)", () => {
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gbk)", () => {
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
describe("Localized book Jude (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gbk)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gbk)", () => {
		const samples = [
			"यहूदा 1:1",
			"यहू. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gbk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gbk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यूहन्‍ना - 3 यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यूहन्‍ना – 3 यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यूहन्‍ना — 3 यूहन्‍ना").osis(), "1John.1-3John.1");
	});
});
