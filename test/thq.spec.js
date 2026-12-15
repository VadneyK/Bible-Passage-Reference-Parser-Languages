import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/thq.js";

describe("Localized book Rev (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (thq)", () => {
		assert.equal(p.parse("परकास 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (thq)", () => {
		const samples = [
			"परकास 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (thq)", () => {
		assert.equal(p.parse("मती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (thq)", () => {
		const samples = [
			"मती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (thq)", () => {
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (thq)", () => {
		const samples = [
			"मरकुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (thq)", () => {
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (thq)", () => {
		const samples = [
			"लुका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (thq)", () => {
		assert.equal(p.parse("१ युहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युहन्‍ना 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (thq)", () => {
		const samples = [
			"१ युहन्‍ना 1:1",
			"१. युहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (thq)", () => {
		assert.equal(p.parse("२ युहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युहन्‍ना 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (thq)", () => {
		const samples = [
			"२ युहन्‍ना 1:1",
			"२. युहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (thq)", () => {
		assert.equal(p.parse("३ युहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. युहन्‍ना 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (thq)", () => {
		const samples = [
			"३ युहन्‍ना 1:1",
			"३. युहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (thq)", () => {
		assert.equal(p.parse("युहन्‍ना 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (thq)", () => {
		const samples = [
			"युहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (thq)", () => {
		assert.equal(p.parse("परेरित 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (thq)", () => {
		const samples = [
			"परेरित 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (thq)", () => {
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (thq)", () => {
		const samples = [
			"रोमी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (thq)", () => {
		assert.equal(p.parse("१ कोरन्‍थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरन्‍थी 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (thq)", () => {
		const samples = [
			"१ कोरन्‍थी 1:1",
			"१. कोरन्‍थी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (thq)", () => {
		assert.equal(p.parse("२ कोरन्‍थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरन्‍थी 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (thq)", () => {
		const samples = [
			"२ कोरन्‍थी 1:1",
			"२. कोरन्‍थी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (thq)", () => {
		assert.equal(p.parse("कलस्‍सी 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (thq)", () => {
		const samples = [
			"कलस्‍सी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (thq)", () => {
		assert.equal(p.parse("गलाती 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (thq)", () => {
		const samples = [
			"गलाती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (thq)", () => {
		assert.equal(p.parse("एफिसी 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (thq)", () => {
		const samples = [
			"एफिसी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (thq)", () => {
		assert.equal(p.parse("फिलिप्‍पी 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (thq)", () => {
		const samples = [
			"फिलिप्‍पी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (thq)", () => {
		assert.equal(p.parse("१ थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेसलोनिकी 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (thq)", () => {
		const samples = [
			"१ थेसलोनिकी 1:1",
			"१. थेसलोनिकी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (thq)", () => {
		assert.equal(p.parse("२ थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेसलोनिकी 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (thq)", () => {
		const samples = [
			"२ थेसलोनिकी 1:1",
			"२. थेसलोनिकी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (thq)", () => {
		assert.equal(p.parse("१ तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमोथी 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (thq)", () => {
		const samples = [
			"१ तिमोथी 1:1",
			"१. तिमोथी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (thq)", () => {
		assert.equal(p.parse("२ तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमोथी 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (thq)", () => {
		const samples = [
			"२ तिमोथी 1:1",
			"२. तिमोथी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (thq)", () => {
		assert.equal(p.parse("तितस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (thq)", () => {
		const samples = [
			"तितस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (thq)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (thq)", () => {
		const samples = [
			"फिलेमोन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (thq)", () => {
		assert.equal(p.parse("हिबरु 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (thq)", () => {
		const samples = [
			"हिबरु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (thq)", () => {
		assert.equal(p.parse("याकुब 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (thq)", () => {
		const samples = [
			"याकुब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (thq)", () => {
		assert.equal(p.parse("१ पतरुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पतरुस 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (thq)", () => {
		const samples = [
			"१ पतरुस 1:1",
			"१. पतरुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (thq)", () => {
		assert.equal(p.parse("२ पतरुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पतरुस 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (thq)", () => {
		const samples = [
			"२ पतरुस 1:1",
			"२. पतरुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (thq)", () => {
		assert.equal(p.parse("यहुदा 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (thq)", () => {
		const samples = [
			"यहुदा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (thq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (thq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना - ३ युहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना – ३ युहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना — ३ युहन्‍ना").osis(), "1John.1-3John.1");
	});
});
