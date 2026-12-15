import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dhi.js";

describe("Localized book Rev (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (dhi)", () => {
		assert.equal(p.parse("प्रकास 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रका 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (dhi)", () => {
		const samples = [
			"प्रकास 1:1",
			"प्रका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (dhi)", () => {
		assert.equal(p.parse("मत्‍ति 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मति 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत् 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (dhi)", () => {
		const samples = [
			"मत्‍ति 1:1",
			"मति 1:1",
			"मत् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dhi)", () => {
		assert.equal(p.parse("मर्कुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्कु 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dhi)", () => {
		const samples = [
			"मर्कुस 1:1",
			"मर्कु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dhi)", () => {
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लुक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dhi)", () => {
		const samples = [
			"लुका 1:1",
			"लुक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (dhi)", () => {
		assert.equal(p.parse("3 युहान्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ युहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 युह 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ युह 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (dhi)", () => {
		const samples = [
			"3 युहान्‍ना 1:1",
			"३ युहन्‍ना 1:1",
			"3 युह 1:1",
			"३ युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (dhi)", () => {
		assert.equal(p.parse("1 युहान्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 युहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 युह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. युहान्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. युहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. युह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ युहान्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ युहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ युह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युहान्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युह 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (dhi)", () => {
		const samples = [
			"1 युहान्‍ना 1:1",
			"1 युहन्‍ना 1:1",
			"1 युह 1:1",
			"1. युहान्‍ना 1:1",
			"1. युहन्‍ना 1:1",
			"1. युह 1:1",
			"१ युहान्‍ना 1:1",
			"१ युहन्‍ना 1:1",
			"१ युह 1:1",
			"१. युहान्‍ना 1:1",
			"१. युहन्‍ना 1:1",
			"१. युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (dhi)", () => {
		assert.equal(p.parse("2 युहान्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 युहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 युह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. युहान्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. युहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. युह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ युहान्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ युहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ युह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युहान्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युह 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (dhi)", () => {
		const samples = [
			"2 युहान्‍ना 1:1",
			"2 युहन्‍ना 1:1",
			"2 युह 1:1",
			"2. युहान्‍ना 1:1",
			"2. युहन्‍ना 1:1",
			"2. युह 1:1",
			"२ युहान्‍ना 1:1",
			"२ युहन्‍ना 1:1",
			"२ युह 1:1",
			"२. युहान्‍ना 1:1",
			"२. युहन्‍ना 1:1",
			"२. युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (dhi)", () => {
		assert.equal(p.parse("युहान्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("युहन्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("युहा 1:1").osis(), "John.1.1");
		assert.equal(p.parse("युह 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (dhi)", () => {
		const samples = [
			"युहान्‍ना 1:1",
			"युहन्‍ना 1:1",
			"युहा 1:1",
			"युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dhi)", () => {
		assert.equal(p.parse("साल्‍तेङ दिङगिल्‍का 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("साल्न्हाका चात्या 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रे 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("साल् 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dhi)", () => {
		const samples = [
			"साल्‍तेङ दिङगिल्‍का 1:1",
			"साल्न्हाका चात्या 1:1",
			"प्रे 1:1",
			"साल् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (dhi)", () => {
		assert.equal(p.parse("रोमि 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोम 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (dhi)", () => {
		const samples = [
			"रोमि 1:1",
			"रोम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (dhi)", () => {
		assert.equal(p.parse("1 कोरिन्‍थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कोरिन्थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कोरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कोर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोरिन्‍थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोरिन्थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोरिन्‍थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोरिन्थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरिन्‍थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरिन्थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोर 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (dhi)", () => {
		const samples = [
			"1 कोरिन्‍थि 1:1",
			"1 कोरिन्थि 1:1",
			"1 कोरि 1:1",
			"1 कोर 1:1",
			"1. कोरिन्‍थि 1:1",
			"1. कोरिन्थि 1:1",
			"1. कोरि 1:1",
			"1. कोर 1:1",
			"१ कोरिन्‍थि 1:1",
			"१ कोरिन्थि 1:1",
			"१ कोरि 1:1",
			"१ कोर 1:1",
			"१. कोरिन्‍थि 1:1",
			"१. कोरिन्थि 1:1",
			"१. कोरि 1:1",
			"१. कोर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (dhi)", () => {
		assert.equal(p.parse("2 कोरिन्थि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कोर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोरिन्थि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ कोरिन्थि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ कोर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरिन्थि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोर 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (dhi)", () => {
		const samples = [
			"2 कोरिन्थि 1:1",
			"2 कोर 1:1",
			"2. कोरिन्थि 1:1",
			"2. कोर 1:1",
			"२ कोरिन्थि 1:1",
			"२ कोर 1:1",
			"२. कोरिन्थि 1:1",
			"२. कोर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (dhi)", () => {
		assert.equal(p.parse("कलस्‍सि 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कलस्सि 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कल 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (dhi)", () => {
		const samples = [
			"कलस्‍सि 1:1",
			"कलस्सि 1:1",
			"कल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (dhi)", () => {
		assert.equal(p.parse("गलाति 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (dhi)", () => {
		const samples = [
			"गलाति 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (dhi)", () => {
		assert.equal(p.parse("एफिसि 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (dhi)", () => {
		const samples = [
			"एफिसि 1:1",
			"एफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (dhi)", () => {
		assert.equal(p.parse("फिलिप्‍पि 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पि 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (dhi)", () => {
		const samples = [
			"फिलिप्‍पि 1:1",
			"फिलिप्पि 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dhi)", () => {
		assert.equal(p.parse("1 थेसोलोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थेस्लोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थेसो 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेसोलोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेस्लोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेसो 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेसोलोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेस्लोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेसो 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेसोलोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस्लोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेसो 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dhi)", () => {
		const samples = [
			"1 थेसोलोनिकि 1:1",
			"1 थेस्लोनिकि 1:1",
			"1 थेसो 1:1",
			"1 थेस 1:1",
			"1. थेसोलोनिकि 1:1",
			"1. थेस्लोनिकि 1:1",
			"1. थेसो 1:1",
			"1. थेस 1:1",
			"१ थेसोलोनिकि 1:1",
			"१ थेस्लोनिकि 1:1",
			"१ थेसो 1:1",
			"१ थेस 1:1",
			"१. थेसोलोनिकि 1:1",
			"१. थेस्लोनिकि 1:1",
			"१. थेसो 1:1",
			"१. थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dhi)", () => {
		assert.equal(p.parse("2 थेसोलोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थेस्लोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थेसो 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थेसोलोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थेस्लोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थेसो 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेसोलोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेस्लोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेसो 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेसोलोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस्लोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेसो 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dhi)", () => {
		const samples = [
			"2 थेसोलोनिकि 1:1",
			"2 थेस्लोनिकि 1:1",
			"2 थेसो 1:1",
			"2 थेस 1:1",
			"2. थेसोलोनिकि 1:1",
			"2. थेस्लोनिकि 1:1",
			"2. थेसो 1:1",
			"2. थेस 1:1",
			"२ थेसोलोनिकि 1:1",
			"२ थेस्लोनिकि 1:1",
			"२ थेसो 1:1",
			"२ थेस 1:1",
			"२. थेसोलोनिकि 1:1",
			"२. थेस्लोनिकि 1:1",
			"२. थेसो 1:1",
			"२. थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dhi)", () => {
		assert.equal(p.parse("1 तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1तिमो 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dhi)", () => {
		const samples = [
			"1 तिमोथि 1:1",
			"1 तिमो 1:1",
			"1. तिमोथि 1:1",
			"1. तिमो 1:1",
			"१ तिमोथि 1:1",
			"१ तिमो 1:1",
			"१. तिमोथि 1:1",
			"१. तिमो 1:1",
			"1तिमोथि 1:1",
			"1तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dhi)", () => {
		assert.equal(p.parse("2 तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमो 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dhi)", () => {
		const samples = [
			"2 तिमोथि 1:1",
			"2 तिमो 1:1",
			"2. तिमोथि 1:1",
			"2. तिमो 1:1",
			"२ तिमोथि 1:1",
			"२ तिमो 1:1",
			"२. तिमोथि 1:1",
			"२. तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dhi)", () => {
		assert.equal(p.parse("तितस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तित 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dhi)", () => {
		const samples = [
			"तितस 1:1",
			"तित 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (dhi)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (dhi)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (dhi)", () => {
		assert.equal(p.parse("हिब्रु 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (dhi)", () => {
		const samples = [
			"हिब्रु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (dhi)", () => {
		assert.equal(p.parse("याकुब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकु 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याक 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (dhi)", () => {
		const samples = [
			"याकुब 1:1",
			"याकु 1:1",
			"याक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (dhi)", () => {
		assert.equal(p.parse("1 पत्‍रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत् 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत्‍रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत् 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत्‍रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत् 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्‍रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत् 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1पतरुस 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (dhi)", () => {
		const samples = [
			"1 पत्‍रुस 1:1",
			"1 पत् 1:1",
			"1 पत 1:1",
			"1. पत्‍रुस 1:1",
			"1. पत् 1:1",
			"1. पत 1:1",
			"१ पत्‍रुस 1:1",
			"१ पत् 1:1",
			"१ पत 1:1",
			"१. पत्‍रुस 1:1",
			"१. पत् 1:1",
			"१. पत 1:1",
			"1पतरुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (dhi)", () => {
		assert.equal(p.parse("2 पत्‍रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत् 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत्‍रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत् 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत्‍रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत् 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्‍रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत् 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("पतरुस 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (dhi)", () => {
		const samples = [
			"2 पत्‍रुस 1:1",
			"2 पत् 1:1",
			"2 पत 1:1",
			"2. पत्‍रुस 1:1",
			"2. पत् 1:1",
			"2. पत 1:1",
			"२ पत्‍रुस 1:1",
			"२ पत् 1:1",
			"२ पत 1:1",
			"२. पत्‍रुस 1:1",
			"२. पत् 1:1",
			"२. पत 1:1",
			"पतरुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (dhi)", () => {
		assert.equal(p.parse("यहुदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहु 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (dhi)", () => {
		const samples = [
			"यहुदा 1:1",
			"यहु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (dhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (dhi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 युहान्‍ना - 3 युहान्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 युहान्‍ना – 3 युहान्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 युहान्‍ना — 3 युहान्‍ना").osis(), "1John.1-3John.1");
	});
});
