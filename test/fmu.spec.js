import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/fmu.js";

describe("Localized book Rev (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (fmu)", () => {
		assert.equal(p.parse("तोह 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (fmu)", () => {
		const samples = [
			"तोह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (fmu)", () => {
		assert.equal(p.parse("मत्ति 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (fmu)", () => {
		const samples = [
			"मत्ति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (fmu)", () => {
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (fmu)", () => {
		const samples = [
			"मरकुस 1:1",
			"मर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (fmu)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (fmu)", () => {
		const samples = [
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (fmu)", () => {
		assert.equal(p.parse("३ युहनाल 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ युह 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (fmu)", () => {
		const samples = [
			"३ युहनाल 1:1",
			"३ युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (fmu)", () => {
		assert.equal(p.parse("१ युहनाल 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ युह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युहनाल 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युह 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (fmu)", () => {
		const samples = [
			"१ युहनाल 1:1",
			"१ युह 1:1",
			"१. युहनाल 1:1",
			"१. युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (fmu)", () => {
		assert.equal(p.parse("युहनाल 1:1").osis(), "John.1.1");
		assert.equal(p.parse("युह 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (fmu)", () => {
		const samples = [
			"युहनाल 1:1",
			"युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (fmu)", () => {
		assert.equal(p.parse("२ यहुनाल 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ युह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यहुनाल 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युह 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (fmu)", () => {
		const samples = [
			"२ यहुनाल 1:1",
			"२ युह 1:1",
			"२. यहुनाल 1:1",
			"२. युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (fmu)", () => {
		assert.equal(p.parse("बुतोंग 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (fmu)", () => {
		const samples = [
			"बुतोंग 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (fmu)", () => {
		assert.equal(p.parse("रोमि 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (fmu)", () => {
		const samples = [
			"रोमि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (fmu)", () => {
		assert.equal(p.parse("१ कुरिन्थुस 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कुरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कुरिन्थुस 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कुरि 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (fmu)", () => {
		const samples = [
			"१ कुरिन्थुस 1:1",
			"१ कुरि 1:1",
			"१. कुरिन्थुस 1:1",
			"१. कुरि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (fmu)", () => {
		assert.equal(p.parse("२ कुरिन्थुस 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ कुरि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कुरिन्थुस 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कुरि 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (fmu)", () => {
		const samples = [
			"२ कुरिन्थुस 1:1",
			"२ कुरि 1:1",
			"२. कुरिन्थुस 1:1",
			"२. कुरि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (fmu)", () => {
		assert.equal(p.parse("कुलुसि 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलु 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (fmu)", () => {
		const samples = [
			"कुलुसि 1:1",
			"कुलु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (fmu)", () => {
		assert.equal(p.parse("गलाति 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (fmu)", () => {
		const samples = [
			"गलाति 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (fmu)", () => {
		assert.equal(p.parse("इफिसुस 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (fmu)", () => {
		const samples = [
			"इफिसुस 1:1",
			"इफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (fmu)", () => {
		assert.equal(p.parse("फिलिप्पि 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (fmu)", () => {
		const samples = [
			"फिलिप्पि 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (fmu)", () => {
		assert.equal(p.parse("१ तिस्लुनि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ तिस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. तिस्लुनि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. तिस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (fmu)", () => {
		const samples = [
			"१ तिस्लुनि 1:1",
			"१ तिस 1:1",
			"१. तिस्लुनि 1:1",
			"१. तिस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (fmu)", () => {
		assert.equal(p.parse("२ तिस्लुनि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ तिस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. तिस्लुनि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. तिस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (fmu)", () => {
		const samples = [
			"२ तिस्लुनि 1:1",
			"२ तिस 1:1",
			"२. तिस्लुनि 1:1",
			"२. तिस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (fmu)", () => {
		assert.equal(p.parse("१ तिमुति 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तिमु 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमुति 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमु 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (fmu)", () => {
		const samples = [
			"१ तिमुति 1:1",
			"१ तिमु 1:1",
			"१. तिमुति 1:1",
			"१. तिमु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (fmu)", () => {
		assert.equal(p.parse("२ तिमुति 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तिमु 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमुति 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमु 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (fmu)", () => {
		const samples = [
			"२ तिमुति 1:1",
			"२ तिमु 1:1",
			"२. तिमुति 1:1",
			"२. तिमु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (fmu)", () => {
		assert.equal(p.parse("तितुस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तितु 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (fmu)", () => {
		const samples = [
			"तितुस 1:1",
			"तितु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (fmu)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (fmu)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (fmu)", () => {
		assert.equal(p.parse("यहुदि 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (fmu)", () => {
		const samples = [
			"यहुदि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (fmu)", () => {
		assert.equal(p.parse("याकुब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकु 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (fmu)", () => {
		const samples = [
			"याकुब 1:1",
			"याकु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (fmu)", () => {
		assert.equal(p.parse("१ पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (fmu)", () => {
		const samples = [
			"१ पतरस 1:1",
			"१ पत 1:1",
			"१. पतरस 1:1",
			"१. पत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (fmu)", () => {
		assert.equal(p.parse("२ पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (fmu)", () => {
		const samples = [
			"२ पतरस 1:1",
			"२ पत 1:1",
			"२. पतरस 1:1",
			"२. पत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (fmu)", () => {
		assert.equal(p.parse("यहुदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहु 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (fmu)", () => {
		const samples = [
			"यहुदा 1:1",
			"यहु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (fmu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (fmu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहनाल - ३ युहनाल").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहनाल – ३ युहनाल").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहनाल — ३ युहनाल").osis(), "1John.1-3John.1");
	});
});
