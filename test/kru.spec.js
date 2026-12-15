import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kru.js";

describe("Localized book Rev (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kru)", () => {
		assert.equal(p.parse("दहदर मंजका कत्‍था 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("दहद 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kru)", () => {
		const samples = [
			"दहदर मंजका कत्‍था 1:1",
			"दहद 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kru)", () => {
		assert.equal(p.parse("मत्तायोस 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्ता 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kru)", () => {
		const samples = [
			"मत्तायोस 1:1",
			"मत्ता 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kru)", () => {
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kru)", () => {
		const samples = [
			"मरकुस 1:1",
			"मर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kru)", () => {
		assert.equal(p.parse("लू‍कस 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kru)", () => {
		const samples = [
			"लू‍कस 1:1",
			"लूक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kru)", () => {
		assert.equal(p.parse("1यॊ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यॊहन 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यॊहन 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kru)", () => {
		const samples = [
			"1यॊ 1:1",
			"1 यॊहन 1:1",
			"1. यॊहन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kru)", () => {
		assert.equal(p.parse("2यॊ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यॊहन 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यॊहन 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kru)", () => {
		const samples = [
			"2यॊ 1:1",
			"2 यॊहन 1:1",
			"2. यॊहन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kru)", () => {
		assert.equal(p.parse("3 यॊहन 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3यॊ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kru)", () => {
		const samples = [
			"3 यॊहन 1:1",
			"3यॊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kru)", () => {
		assert.equal(p.parse("यॊहनस 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यॊ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kru)", () => {
		const samples = [
			"यॊहनस 1:1",
			"यॊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kru)", () => {
		assert.equal(p.parse("त‍इरकर 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("त‍इ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kru)", () => {
		const samples = [
			"त‍इरकर 1:1",
			"त‍इ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kru)", () => {
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kru)", () => {
		const samples = [
			"रोमी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kru)", () => {
		assert.equal(p.parse("1 कोरिन्‍थ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोरिन्‍थ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1कोरि 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kru)", () => {
		const samples = [
			"1 कोरिन्‍थ 1:1",
			"1. कोरिन्‍थ 1:1",
			"1कोरि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kru)", () => {
		assert.equal(p.parse("2 कोरिन्‍थ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोरिन्‍थ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2कोरि 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kru)", () => {
		const samples = [
			"2 कोरिन्‍थ 1:1",
			"2. कोरिन्‍थ 1:1",
			"2कोरि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kru)", () => {
		assert.equal(p.parse("कोलोस्से 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कोलो 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kru)", () => {
		const samples = [
			"कोलोस्से 1:1",
			"कोलो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kru)", () => {
		assert.equal(p.parse("गलातिया 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kru)", () => {
		const samples = [
			"गलातिया 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kru)", () => {
		assert.equal(p.parse("इफेसुस 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफे 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kru)", () => {
		const samples = [
			"इफेसुस 1:1",
			"इफे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kru)", () => {
		assert.equal(p.parse("फिलिप्‍पी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kru)", () => {
		const samples = [
			"फिलिप्‍पी 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kru)", () => {
		assert.equal(p.parse("1 थेस्‍सलोनिकॆयर 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेस्‍सलोनिकॆयर 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1थेस्‍स 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kru)", () => {
		const samples = [
			"1 थेस्‍सलोनिकॆयर 1:1",
			"1. थेस्‍सलोनिकॆयर 1:1",
			"1थेस्‍स 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kru)", () => {
		assert.equal(p.parse("2 थेस्‍सलोनिकॆयर 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थेस्‍सलोनिकॆयर 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2थेस्‍स 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kru)", () => {
		const samples = [
			"2 थेस्‍सलोनिकॆयर 1:1",
			"2. थेस्‍सलोनिकॆयर 1:1",
			"2थेस्‍स 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kru)", () => {
		assert.equal(p.parse("1 तीमोथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमोथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1तीमो 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kru)", () => {
		const samples = [
			"1 तीमोथियुस 1:1",
			"1. तीमोथियुस 1:1",
			"1तीमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kru)", () => {
		assert.equal(p.parse("2 तीमोथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमोथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2तीमो 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kru)", () => {
		const samples = [
			"2 तीमोथियुस 1:1",
			"2. तीमोथियुस 1:1",
			"2तीमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kru)", () => {
		assert.equal(p.parse("तीतुस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतु 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kru)", () => {
		const samples = [
			"तीतुस 1:1",
			"तीतु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kru)", () => {
		assert.equal(p.parse("फिलॆमॊन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिलॆ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kru)", () => {
		const samples = [
			"फिलॆमॊन 1:1",
			"फिलॆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kru)", () => {
		assert.equal(p.parse("इब्रानी 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्रा 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kru)", () => {
		const samples = [
			"इब्रानी 1:1",
			"इब्रा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kru)", () => {
		assert.equal(p.parse("याकॊब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकॊ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kru)", () => {
		const samples = [
			"याकॊब 1:1",
			"याकॊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kru)", () => {
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1पत 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kru)", () => {
		const samples = [
			"1 पतरस 1:1",
			"1. पतरस 1:1",
			"1पत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kru)", () => {
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2पत 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kru)", () => {
		const samples = [
			"2 पतरस 1:1",
			"2. पतरस 1:1",
			"2पत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kru)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kru)", () => {
		const samples = [
			"यहूदा 1:1",
			"यहू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kru)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kru)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1यॊ - 3 यॊहन").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1यॊ – 3 यॊहन").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1यॊ — 3 यॊहन").osis(), "1John.1-3John.1");
	});
});
