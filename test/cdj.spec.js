import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/cdj.js";

describe("Localized book Rev (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (cdj)", () => {
		assert.equal(p.parse("प्रकाशित वाक्य 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रका. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (cdj)", () => {
		const samples = [
			"प्रकाशित वाक्य 1:1",
			"प्रका. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (cdj)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (cdj)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (cdj)", () => {
		assert.equal(p.parse("मरकुस. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (cdj)", () => {
		const samples = [
			"मरकुस. 1:1",
			"मरकुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (cdj)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (cdj)", () => {
		const samples = [
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (cdj)", () => {
		assert.equal(p.parse("1 यहुन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूह. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यहुन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूह. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (cdj)", () => {
		const samples = [
			"1 यहुन्ना 1:1",
			"1 यूह. 1:1",
			"1. यहुन्ना 1:1",
			"1. यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (cdj)", () => {
		assert.equal(p.parse("2 यहुन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूह. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यहुन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूह. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (cdj)", () => {
		const samples = [
			"2 यहुन्ना 1:1",
			"2 यूह. 1:1",
			"2. यहुन्ना 1:1",
			"2. यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (cdj)", () => {
		assert.equal(p.parse("3 यहुन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूह. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यहुन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूह. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (cdj)", () => {
		const samples = [
			"3 यहुन्ना 1:1",
			"3 यूह. 1:1",
			"3. यहुन्ना 1:1",
			"3. यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (cdj)", () => {
		assert.equal(p.parse("यहुन्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूह. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (cdj)", () => {
		const samples = [
			"यहुन्ना 1:1",
			"यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (cdj)", () => {
		assert.equal(p.parse("प्रेरितों के काम 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरि. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (cdj)", () => {
		const samples = [
			"प्रेरितों के काम 1:1",
			"प्रेरि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (cdj)", () => {
		assert.equal(p.parse("रोमियो 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमि. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (cdj)", () => {
		const samples = [
			"रोमियो 1:1",
			"रोमि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (cdj)", () => {
		assert.equal(p.parse("1 कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरि. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरि. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (cdj)", () => {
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
describe("Localized book 2Cor (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (cdj)", () => {
		assert.equal(p.parse("2 कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरि. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरि. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (cdj)", () => {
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
describe("Localized book Col (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (cdj)", () => {
		assert.equal(p.parse("कुलुस्सियों 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलु. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (cdj)", () => {
		const samples = [
			"कुलुस्सियों 1:1",
			"कुलु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (cdj)", () => {
		assert.equal(p.parse("गलातियों 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (cdj)", () => {
		const samples = [
			"गलातियों 1:1",
			"गला. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (cdj)", () => {
		assert.equal(p.parse("इफिसियों 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफि. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (cdj)", () => {
		const samples = [
			"इफिसियों 1:1",
			"इफि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (cdj)", () => {
		assert.equal(p.parse("फिलिप्पियों 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (cdj)", () => {
		const samples = [
			"फिलिप्पियों 1:1",
			"फिलि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (cdj)", () => {
		assert.equal(p.parse("1 थिस्सलुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्स. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्सलुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्स. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (cdj)", () => {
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
describe("Localized book 2Thess (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (cdj)", () => {
		assert.equal(p.parse("2 थिस्सलुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्स. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्सलुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्स. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (cdj)", () => {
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
describe("Localized book 1Tim (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (cdj)", () => {
		assert.equal(p.parse("1 तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमु. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमु. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (cdj)", () => {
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
describe("Localized book 2Tim (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (cdj)", () => {
		assert.equal(p.parse("2 तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीमु. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमु. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (cdj)", () => {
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
describe("Localized book Titus (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (cdj)", () => {
		assert.equal(p.parse("तीतु. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतुस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (cdj)", () => {
		const samples = [
			"तीतु. 1:1",
			"तीतुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (cdj)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (cdj)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (cdj)", () => {
		assert.equal(p.parse("इब्रानियों 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्रा. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (cdj)", () => {
		const samples = [
			"इब्रानियों 1:1",
			"इब्रा. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (cdj)", () => {
		assert.equal(p.parse("याकु. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकुब 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (cdj)", () => {
		const samples = [
			"याकु. 1:1",
			"याकुब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (cdj)", () => {
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (cdj)", () => {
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
describe("Localized book 2Pet (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (cdj)", () => {
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (cdj)", () => {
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
describe("Localized book Jude (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (cdj)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (cdj)", () => {
		const samples = [
			"यहूदा 1:1",
			"यहू. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (cdj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (cdj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यहुन्ना - 3 यहुन्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यहुन्ना – 3 यहुन्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यहुन्ना — 3 यहुन्ना").osis(), "1John.1-3John.1");
	});
});
