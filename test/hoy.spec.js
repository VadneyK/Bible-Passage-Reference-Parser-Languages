import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hoy.js";

describe("Localized book Rev (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hoy)", () => {
		assert.equal(p.parse("प्रकाशितवाक्य 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hoy)", () => {
		const samples = [
			"प्रकाशितवाक्य 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hoy)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hoy)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hoy)", () => {
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hoy)", () => {
		const samples = [
			"मरकुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hoy)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hoy)", () => {
		const samples = [
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hoy)", () => {
		assert.equal(p.parse("१ यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूहन्ना 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hoy)", () => {
		const samples = [
			"१ यूहन्ना 1:1",
			"१. यूहन्ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hoy)", () => {
		assert.equal(p.parse("२ यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूहन्ना 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hoy)", () => {
		const samples = [
			"२ यूहन्ना 1:1",
			"२. यूहन्ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hoy)", () => {
		assert.equal(p.parse("३ यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. यूहन्ना 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hoy)", () => {
		const samples = [
			"३ यूहन्ना 1:1",
			"३. यूहन्ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hoy)", () => {
		assert.equal(p.parse("यूहन्ना 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hoy)", () => {
		const samples = [
			"यूहन्ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hoy)", () => {
		assert.equal(p.parse("प्रेरितगोळ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hoy)", () => {
		const samples = [
			"प्रेरितगोळ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hoy)", () => {
		assert.equal(p.parse("रोमियों 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hoy)", () => {
		const samples = [
			"रोमियों 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hoy)", () => {
		assert.equal(p.parse("१ कुरिन्थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कुरिन्थि 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hoy)", () => {
		const samples = [
			"१ कुरिन्थि 1:1",
			"१. कुरिन्थि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hoy)", () => {
		assert.equal(p.parse("२ कुरिन्थि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कुरिन्थि 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hoy)", () => {
		const samples = [
			"२ कुरिन्थि 1:1",
			"२. कुरिन्थि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hoy)", () => {
		assert.equal(p.parse("कुलुस्सिगोळ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hoy)", () => {
		const samples = [
			"कुलुस्सिगोळ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hoy)", () => {
		assert.equal(p.parse("गलातिगोळ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hoy)", () => {
		const samples = [
			"गलातिगोळ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hoy)", () => {
		assert.equal(p.parse("इफिसिगोळ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hoy)", () => {
		const samples = [
			"इफिसिगोळ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hoy)", () => {
		assert.equal(p.parse("फिलिप्पिगोळ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hoy)", () => {
		const samples = [
			"फिलिप्पिगोळ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hoy)", () => {
		assert.equal(p.parse("१ थिस्सलुनीकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थिस्सलुनीकि 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hoy)", () => {
		const samples = [
			"१ थिस्सलुनीकि 1:1",
			"१. थिस्सलुनीकि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hoy)", () => {
		assert.equal(p.parse("२ थिस्सलुनीकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थिस्सलुनीकि 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hoy)", () => {
		const samples = [
			"२ थिस्सलुनीकि 1:1",
			"२. थिस्सलुनीकि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hoy)", () => {
		assert.equal(p.parse("१ तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तीमुथियुस 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hoy)", () => {
		const samples = [
			"१ तीमुथियुस 1:1",
			"१. तीमुथियुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hoy)", () => {
		assert.equal(p.parse("२ तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तीमुथियुस 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hoy)", () => {
		const samples = [
			"२ तीमुथियुस 1:1",
			"२. तीमुथियुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hoy)", () => {
		assert.equal(p.parse("तीतुस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hoy)", () => {
		const samples = [
			"तीतुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hoy)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hoy)", () => {
		const samples = [
			"फिलेमोन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hoy)", () => {
		assert.equal(p.parse("इब्रानिगोळ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hoy)", () => {
		const samples = [
			"इब्रानिगोळ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hoy)", () => {
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hoy)", () => {
		const samples = [
			"याकूब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hoy)", () => {
		assert.equal(p.parse("१ पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पतरस 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hoy)", () => {
		const samples = [
			"१ पतरस 1:1",
			"१. पतरस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hoy)", () => {
		assert.equal(p.parse("२ पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पतरस 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hoy)", () => {
		const samples = [
			"२ पतरस 1:1",
			"२. पतरस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hoy)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hoy)", () => {
		const samples = [
			"यहूदा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (hoy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hoy)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ यूहन्ना - ३ यूहन्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ यूहन्ना – ३ यूहन्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ यूहन्ना — ३ यूहन्ना").osis(), "1John.1-3John.1");
	});
});
