import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/thl.js";

describe("Localized book Rev (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (thl)", () => {
		assert.equal(p.parse("प्रका. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकाश 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रका 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (thl)", () => {
		const samples = [
			"प्रका. 1:1",
			"प्रकाश 1:1",
			"प्रका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (thl)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (thl)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (thl)", () => {
		assert.equal(p.parse("मर्कू. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्कूस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्क 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (thl)", () => {
		const samples = [
			"मर्कू. 1:1",
			"मर्कूस 1:1",
			"मर्क 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (thl)", () => {
		assert.equal(p.parse("लूक. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (thl)", () => {
		const samples = [
			"लूक. 1:1",
			"लूका 1:1",
			"लूक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (thl)", () => {
		assert.equal(p.parse("१ यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ यूह. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ यूह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूह. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूह 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (thl)", () => {
		const samples = [
			"१ यूहन्‍ना 1:1",
			"१ यूहन्ना 1:1",
			"१ यूह. 1:1",
			"१ यूह 1:1",
			"१. यूहन्‍ना 1:1",
			"१. यूहन्ना 1:1",
			"१. यूह. 1:1",
			"१. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (thl)", () => {
		assert.equal(p.parse("२ यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ यूह. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ यूह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूह. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूह 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (thl)", () => {
		const samples = [
			"२ यूहन्‍ना 1:1",
			"२ यूहन्ना 1:1",
			"२ यूह. 1:1",
			"२ यूह 1:1",
			"२. यूहन्‍ना 1:1",
			"२. यूहन्ना 1:1",
			"२. यूह. 1:1",
			"२. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (thl)", () => {
		assert.equal(p.parse("३ यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ यूह. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ यूह 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. यूह. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. यूह 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (thl)", () => {
		const samples = [
			"३ यूहन्‍ना 1:1",
			"३ यूहन्ना 1:1",
			"३ यूह. 1:1",
			"३ यूह 1:1",
			"३. यूहन्‍ना 1:1",
			"३. यूहन्ना 1:1",
			"३. यूह. 1:1",
			"३. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (thl)", () => {
		assert.equal(p.parse("यूहन्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूहन्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूह. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूह 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (thl)", () => {
		const samples = [
			"यूहन्‍ना 1:1",
			"यूहन्ना 1:1",
			"यूह. 1:1",
			"यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (thl)", () => {
		assert.equal(p.parse("निउत. का. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("निउतरह्या 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरित 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रे 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (thl)", () => {
		const samples = [
			"निउत. का. 1:1",
			"निउतरह्या 1:1",
			"प्रेरित 1:1",
			"प्रे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (thl)", () => {
		assert.equal(p.parse("रोम. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोम 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (thl)", () => {
		const samples = [
			"रोम. 1:1",
			"रोमी 1:1",
			"रोम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (thl)", () => {
		assert.equal(p.parse("१ कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोरि. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरि. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोर 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (thl)", () => {
		const samples = [
			"१ कोरिन्थी 1:1",
			"१ कोरि. 1:1",
			"१ कोर 1:1",
			"१. कोरिन्थी 1:1",
			"१. कोरि. 1:1",
			"१. कोर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (thl)", () => {
		assert.equal(p.parse("२ कोरिन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ कोरि. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ कोर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरिन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरि. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोर 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (thl)", () => {
		const samples = [
			"२ कोरिन्थी 1:1",
			"२ कोरि. 1:1",
			"२ कोर 1:1",
			"२. कोरिन्थी 1:1",
			"२. कोरि. 1:1",
			"२. कोर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (thl)", () => {
		assert.equal(p.parse("कलस्सी 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कल. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कल 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (thl)", () => {
		const samples = [
			"कलस्सी 1:1",
			"कल. 1:1",
			"कल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (thl)", () => {
		assert.equal(p.parse("गलाती 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (thl)", () => {
		const samples = [
			"गलाती 1:1",
			"गला. 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (thl)", () => {
		assert.equal(p.parse("एफिसी 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफि. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (thl)", () => {
		const samples = [
			"एफिसी 1:1",
			"एफि. 1:1",
			"एफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (thl)", () => {
		assert.equal(p.parse("फिलिप्पी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (thl)", () => {
		const samples = [
			"फिलिप्पी 1:1",
			"फिलि. 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (thl)", () => {
		assert.equal(p.parse("१ थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेस. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (thl)", () => {
		const samples = [
			"१ थेसलोनिकी 1:1",
			"१ थेस. 1:1",
			"१ थेस 1:1",
			"१. थेसलोनिकी 1:1",
			"१. थेस. 1:1",
			"१. थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (thl)", () => {
		assert.equal(p.parse("२ थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेस. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (thl)", () => {
		const samples = [
			"२ थेसलोनिकी 1:1",
			"२ थेस. 1:1",
			"२ थेस 1:1",
			"२. थेसलोनिकी 1:1",
			"२. थेस. 1:1",
			"२. थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (thl)", () => {
		assert.equal(p.parse("१ तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तिमो. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमो. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमो 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (thl)", () => {
		const samples = [
			"१ तिमोथी 1:1",
			"१ तिमो. 1:1",
			"१ तिमो 1:1",
			"१. तिमोथी 1:1",
			"१. तिमो. 1:1",
			"१. तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (thl)", () => {
		assert.equal(p.parse("२ तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तिमो. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमो. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमो 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (thl)", () => {
		const samples = [
			"२ तिमोथी 1:1",
			"२ तिमो. 1:1",
			"२ तिमो 1:1",
			"२. तिमोथी 1:1",
			"२. तिमो. 1:1",
			"२. तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (thl)", () => {
		assert.equal(p.parse("तीत. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीत 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (thl)", () => {
		const samples = [
			"तीत. 1:1",
			"तीतस 1:1",
			"तीत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (thl)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (thl)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले. 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (thl)", () => {
		assert.equal(p.parse("हिब्रू 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("हिब. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("हिब 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (thl)", () => {
		const samples = [
			"हिब्रू 1:1",
			"हिब. 1:1",
			"हिब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (thl)", () => {
		assert.equal(p.parse("याकू. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याक 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (thl)", () => {
		const samples = [
			"याकू. 1:1",
			"याकूब 1:1",
			"याक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (thl)", () => {
		assert.equal(p.parse("१ पत्रु. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्रु. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्र 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (thl)", () => {
		const samples = [
			"१ पत्रु. 1:1",
			"१ पत्रुस 1:1",
			"१ पत्र 1:1",
			"१. पत्रु. 1:1",
			"१. पत्रुस 1:1",
			"१. पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (thl)", () => {
		assert.equal(p.parse("२ पत्रु. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्रु. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्र 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (thl)", () => {
		const samples = [
			"२ पत्रु. 1:1",
			"२ पत्रुस 1:1",
			"२ पत्र 1:1",
			"२. पत्रु. 1:1",
			"२. पत्रुस 1:1",
			"२. पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (thl)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (thl)", () => {
		const samples = [
			"यहूदा 1:1",
			"यहू. 1:1",
			"यहू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (thl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (thl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ यूहन्‍ना - ३ यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ यूहन्‍ना – ३ यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ यूहन्‍ना — ३ यूहन्‍ना").osis(), "1John.1-3John.1");
	});
});
