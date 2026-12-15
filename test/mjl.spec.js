import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mjl.js";

describe("Localized book Rev (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mjl)", () => {
		assert.equal(p.parse("प्रकासना री गल्ला 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रका. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mjl)", () => {
		const samples = [
			"प्रकासना री गल्ला 1:1",
			"प्रका. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mjl)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mjl)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mjl)", () => {
		assert.equal(p.parse("मरकु. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mjl)", () => {
		const samples = [
			"मरकु. 1:1",
			"मरकुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mjl)", () => {
		assert.equal(p.parse("लूक. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mjl)", () => {
		const samples = [
			"लूक. 1:1",
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mjl)", () => {
		assert.equal(p.parse("1 यहून्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यहू. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यहून्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यहू. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mjl)", () => {
		const samples = [
			"1 यहून्ना 1:1",
			"1 यहू. 1:1",
			"1. यहून्ना 1:1",
			"1. यहू. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mjl)", () => {
		assert.equal(p.parse("2 यहून्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यहू. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यहून्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यहू. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mjl)", () => {
		const samples = [
			"2 यहून्ना 1:1",
			"2 यहू. 1:1",
			"2. यहून्ना 1:1",
			"2. यहू. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mjl)", () => {
		assert.equal(p.parse("3 यहून्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यहू. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यहून्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यहू. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mjl)", () => {
		const samples = [
			"3 यहून्ना 1:1",
			"3 यहू. 1:1",
			"3. यहून्ना 1:1",
			"3. यहू. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mjl)", () => {
		assert.equal(p.parse("यहून्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यहू. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mjl)", () => {
		const samples = [
			"यहून्ना 1:1",
			"यहू. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mjl)", () => {
		assert.equal(p.parse("चुणिरे चेले रे काम 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("चुणिरे चेले 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mjl)", () => {
		const samples = [
			"चुणिरे चेले रे काम 1:1",
			"चुणिरे चेले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mjl)", () => {
		assert.equal(p.parse("रोमियो 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमि. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mjl)", () => {
		const samples = [
			"रोमियो 1:1",
			"रोमि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mjl)", () => {
		assert.equal(p.parse("1 कुरिन्थियो 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरि. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्थियो 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरि. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mjl)", () => {
		const samples = [
			"1 कुरिन्थियो 1:1",
			"1 कुरि. 1:1",
			"1. कुरिन्थियो 1:1",
			"1. कुरि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mjl)", () => {
		assert.equal(p.parse("2 कुरिन्थियो 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरि. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्थियो 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरि. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mjl)", () => {
		const samples = [
			"2 कुरिन्थियो 1:1",
			"2 कुरि. 1:1",
			"2. कुरिन्थियो 1:1",
			"2. कुरि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mjl)", () => {
		assert.equal(p.parse("कुलुस्सियो 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुल. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mjl)", () => {
		const samples = [
			"कुलुस्सियो 1:1",
			"कुल. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mjl)", () => {
		assert.equal(p.parse("गलातियो 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mjl)", () => {
		const samples = [
			"गलातियो 1:1",
			"गला. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mjl)", () => {
		assert.equal(p.parse("इफिसियो 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफि. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mjl)", () => {
		const samples = [
			"इफिसियो 1:1",
			"इफि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mjl)", () => {
		assert.equal(p.parse("फिलिप्पियो 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पी. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mjl)", () => {
		const samples = [
			"फिलिप्पियो 1:1",
			"फिलिप्पी. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mjl)", () => {
		assert.equal(p.parse("1 थिस्सलुनकियो 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्स. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्सलुनकियो 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्स. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mjl)", () => {
		const samples = [
			"1 थिस्सलुनकियो 1:1",
			"1 थिस्स. 1:1",
			"1. थिस्सलुनकियो 1:1",
			"1. थिस्स. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mjl)", () => {
		assert.equal(p.parse("2 थिस्सलुनकियो 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्स. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्सलुनकियो 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्स. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mjl)", () => {
		const samples = [
			"2 थिस्सलुनकियो 1:1",
			"2 थिस्स. 1:1",
			"2. थिस्सलुनकियो 1:1",
			"2. थिस्स. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mjl)", () => {
		assert.equal(p.parse("1 तिमिथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमि. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमिथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमि. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mjl)", () => {
		const samples = [
			"1 तिमिथियुस 1:1",
			"1 तिमि. 1:1",
			"1. तिमिथियुस 1:1",
			"1. तिमि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mjl)", () => {
		assert.equal(p.parse("2 तिमिथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमि. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमिथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमि. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mjl)", () => {
		const samples = [
			"2 तिमिथियुस 1:1",
			"2 तिमि. 1:1",
			"2. तिमिथियुस 1:1",
			"2. तिमि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mjl)", () => {
		assert.equal(p.parse("तितु. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तितुस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mjl)", () => {
		const samples = [
			"तितु. 1:1",
			"तितुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mjl)", () => {
		assert.equal(p.parse("फिलेमो. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mjl)", () => {
		const samples = [
			"फिलेमो. 1:1",
			"फिलेमोन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mjl)", () => {
		assert.equal(p.parse("इब्रानियो 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्रा. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mjl)", () => {
		const samples = [
			"इब्रानियो 1:1",
			"इब्रा. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mjl)", () => {
		assert.equal(p.parse("याकू. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mjl)", () => {
		const samples = [
			"याकू. 1:1",
			"याकूब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mjl)", () => {
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mjl)", () => {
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
describe("Localized book 2Pet (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mjl)", () => {
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mjl)", () => {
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
describe("Localized book Jude (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mjl)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mjl)", () => {
		const samples = [
			"यहूदा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mjl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mjl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यहून्ना - 3 यहून्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यहून्ना – 3 यहून्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यहून्ना — 3 यहून्ना").osis(), "1John.1-3John.1");
	});
});
