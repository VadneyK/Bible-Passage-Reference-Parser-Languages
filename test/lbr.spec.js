import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lbr.js";

describe("Localized book Rev (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lbr)", () => {
		assert.equal(p.parse("सेन्‍चि 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lbr)", () => {
		const samples = [
			"सेन्‍चि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lbr)", () => {
		assert.equal(p.parse("मट्‌टि 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lbr)", () => {
		const samples = [
			"मट्‌टि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lbr)", () => {
		assert.equal(p.parse("मारकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मारकु 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lbr)", () => {
		const samples = [
			"मारकुस 1:1",
			"मारकु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lbr)", () => {
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lbr)", () => {
		const samples = [
			"लुका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lbr)", () => {
		assert.equal(p.parse("१ युहान्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ युहा 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युहान्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युहा 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lbr)", () => {
		const samples = [
			"१ युहान्‍ना 1:1",
			"१ युहा 1:1",
			"१. युहान्‍ना 1:1",
			"१. युहा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lbr)", () => {
		assert.equal(p.parse("२ युहान्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ युहा 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युहान्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युहा 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lbr)", () => {
		const samples = [
			"२ युहान्‍ना 1:1",
			"२ युहा 1:1",
			"२. युहान्‍ना 1:1",
			"२. युहा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lbr)", () => {
		assert.equal(p.parse("३ युहान्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ युहा 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. युहान्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. युहा 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lbr)", () => {
		const samples = [
			"३ युहान्‍ना 1:1",
			"३ युहा 1:1",
			"३. युहान्‍ना 1:1",
			"३. युहा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lbr)", () => {
		assert.equal(p.parse("युहान्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("युहा 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lbr)", () => {
		const samples = [
			"युहान्‍ना 1:1",
			"युहा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lbr)", () => {
		assert.equal(p.parse("सॆःक्‍ढुङ्‌पा 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("सॆःक्‍ढु 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lbr)", () => {
		const samples = [
			"सॆःक्‍ढुङ्‌पा 1:1",
			"सॆःक्‍ढु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lbr)", () => {
		assert.equal(p.parse("रोमि 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lbr)", () => {
		const samples = [
			"रोमि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lbr)", () => {
		assert.equal(p.parse("१ कोरेन्‍ठि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ को 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरेन्‍ठि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. को 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lbr)", () => {
		const samples = [
			"१ कोरेन्‍ठि 1:1",
			"१ को 1:1",
			"१. कोरेन्‍ठि 1:1",
			"१. को 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lbr)", () => {
		assert.equal(p.parse("२ कोरेन्‍ठि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ को 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरेन्‍ठि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. को 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lbr)", () => {
		const samples = [
			"२ कोरेन्‍ठि 1:1",
			"२ को 1:1",
			"२. कोरेन्‍ठि 1:1",
			"२. को 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lbr)", () => {
		assert.equal(p.parse("कालास्‍सि 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("काला 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lbr)", () => {
		const samples = [
			"कालास्‍सि 1:1",
			"काला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lbr)", () => {
		assert.equal(p.parse("गालाटि 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lbr)", () => {
		const samples = [
			"गालाटि 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lbr)", () => {
		assert.equal(p.parse("एफिसि 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lbr)", () => {
		const samples = [
			"एफिसि 1:1",
			"एफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lbr)", () => {
		assert.equal(p.parse("फिलिप्‍पि 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lbr)", () => {
		const samples = [
			"फिलिप्‍पि 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lbr)", () => {
		assert.equal(p.parse("१ ठेसलोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ ठेस्‍स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. ठेसलोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. ठेस्‍स 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lbr)", () => {
		const samples = [
			"१ ठेसलोनिकि 1:1",
			"१ ठेस्‍स 1:1",
			"१. ठेसलोनिकि 1:1",
			"१. ठेस्‍स 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lbr)", () => {
		assert.equal(p.parse("२ ठेसलोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ ठेस्‍स 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. ठेसलोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. ठेस्‍स 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lbr)", () => {
		const samples = [
			"२ ठेसलोनिकि 1:1",
			"२ ठेस्‍स 1:1",
			"२. ठेसलोनिकि 1:1",
			"२. ठेस्‍स 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lbr)", () => {
		assert.equal(p.parse("१ टिमोठि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ टिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. टिमोठि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. टिमो 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lbr)", () => {
		const samples = [
			"१ टिमोठि 1:1",
			"१ टिमो 1:1",
			"१. टिमोठि 1:1",
			"१. टिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lbr)", () => {
		assert.equal(p.parse("२ टिमोठि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ टिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. टिमोठि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. टिमो 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lbr)", () => {
		const samples = [
			"२ टिमोठि 1:1",
			"२ टिमो 1:1",
			"२. टिमोठि 1:1",
			"२. टिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lbr)", () => {
		assert.equal(p.parse("टिटस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("टिट 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lbr)", () => {
		const samples = [
			"टिटस 1:1",
			"टिट 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lbr)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lbr)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lbr)", () => {
		assert.equal(p.parse("हिबुरु 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("हिबु 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lbr)", () => {
		const samples = [
			"हिबुरु 1:1",
			"हिबु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lbr)", () => {
		assert.equal(p.parse("याकुब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकु 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lbr)", () => {
		const samples = [
			"याकुब 1:1",
			"याकु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lbr)", () => {
		assert.equal(p.parse("१ पाट्‌रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पाट् 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पाट्‌रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पाट् 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lbr)", () => {
		const samples = [
			"१ पाट्‌रुस 1:1",
			"१ पाट् 1:1",
			"१. पाट्‌रुस 1:1",
			"१. पाट् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lbr)", () => {
		assert.equal(p.parse("२ पाट्‌रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पाट् 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पाट्‌रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पाट् 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lbr)", () => {
		const samples = [
			"२ पाट्‌रुस 1:1",
			"२ पाट् 1:1",
			"२. पाट्‌रुस 1:1",
			"२. पाट् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lbr)", () => {
		assert.equal(p.parse("याहुडा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("याहु 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lbr)", () => {
		const samples = [
			"याहुडा 1:1",
			"याहु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lbr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहान्‍ना - ३ युहान्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहान्‍ना – ३ युहान्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहान्‍ना — ३ युहान्‍ना").osis(), "1John.1-3John.1");
	});
});
