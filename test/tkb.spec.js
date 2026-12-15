import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tkb.js";

describe("Localized book Rev (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tkb)", () => {
		assert.equal(p.parse("परकासन 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("परका 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tkb)", () => {
		const samples = [
			"परकासन 1:1",
			"परका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tkb)", () => {
		assert.equal(p.parse("मत्‍ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tkb)", () => {
		const samples = [
			"मत्‍ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tkb)", () => {
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मरकु 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tkb)", () => {
		const samples = [
			"मरकुस 1:1",
			"मरकु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tkb)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tkb)", () => {
		const samples = [
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tkb)", () => {
		assert.equal(p.parse("1 यहून्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यहून 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यहून्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यहून 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tkb)", () => {
		const samples = [
			"1 यहून्‍ना 1:1",
			"1 यहून 1:1",
			"1. यहून्‍ना 1:1",
			"1. यहून 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tkb)", () => {
		assert.equal(p.parse("2 यहून्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यहून 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यहून्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यहून 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tkb)", () => {
		const samples = [
			"2 यहून्‍ना 1:1",
			"2 यहून 1:1",
			"2. यहून्‍ना 1:1",
			"2. यहून 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tkb)", () => {
		assert.equal(p.parse("3 यहून्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यहून 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यहून्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यहून 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tkb)", () => {
		const samples = [
			"3 यहून्‍ना 1:1",
			"3 यहून 1:1",
			"3. यहून्‍ना 1:1",
			"3. यहून 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tkb)", () => {
		assert.equal(p.parse("यहून्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यहून 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tkb)", () => {
		const samples = [
			"यहून्‍ना 1:1",
			"यहून 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tkb)", () => {
		assert.equal(p.parse("चेलौ के काम 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("चेलौ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tkb)", () => {
		const samples = [
			"चेलौ के काम 1:1",
			"चेलौ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tkb)", () => {
		assert.equal(p.parse("रोमियो 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tkb)", () => {
		const samples = [
			"रोमियो 1:1",
			"रोमी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tkb)", () => {
		assert.equal(p.parse("1 कुरन्‍थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरन्‍थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुर 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tkb)", () => {
		const samples = [
			"1 कुरन्‍थियों 1:1",
			"1 कुर 1:1",
			"1. कुरन्‍थियों 1:1",
			"1. कुर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tkb)", () => {
		assert.equal(p.parse("2 कुरन्‍थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरन्‍थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुर 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tkb)", () => {
		const samples = [
			"2 कुरन्‍थियों 1:1",
			"2 कुर 1:1",
			"2. कुरन्‍थियों 1:1",
			"2. कुर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tkb)", () => {
		assert.equal(p.parse("कुलुसिऔं 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलु 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tkb)", () => {
		const samples = [
			"कुलुसिऔं 1:1",
			"कुलु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tkb)", () => {
		assert.equal(p.parse("गलातिऔ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tkb)", () => {
		const samples = [
			"गलातिऔ 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tkb)", () => {
		assert.equal(p.parse("इफिसिऔ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tkb)", () => {
		const samples = [
			"इफिसिऔ 1:1",
			"इफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tkb)", () => {
		assert.equal(p.parse("फिलिप्‍पीऔ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tkb)", () => {
		const samples = [
			"फिलिप्‍पीऔ 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tkb)", () => {
		assert.equal(p.parse("1 थिसलुनीकियौ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिसलुनीकियौ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tkb)", () => {
		const samples = [
			"1 थिसलुनीकियौ 1:1",
			"1 थिस 1:1",
			"1. थिसलुनीकियौ 1:1",
			"1. थिस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tkb)", () => {
		assert.equal(p.parse("2 थिसलुनीकियौ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिसलुनीकियौ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tkb)", () => {
		const samples = [
			"2 थिसलुनीकियौ 1:1",
			"2 थिस 1:1",
			"2. थिसलुनीकियौ 1:1",
			"2. थिस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tkb)", () => {
		assert.equal(p.parse("1 तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमु 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमु 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tkb)", () => {
		const samples = [
			"1 तीमुथियुस 1:1",
			"1 तीमु 1:1",
			"1. तीमुथियुस 1:1",
			"1. तीमु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tkb)", () => {
		assert.equal(p.parse("2 तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीमु 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमु 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tkb)", () => {
		const samples = [
			"2 तीमुथियुस 1:1",
			"2 तीमु 1:1",
			"2. तीमुथियुस 1:1",
			"2. तीमु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tkb)", () => {
		assert.equal(p.parse("तीतुस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतु 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tkb)", () => {
		const samples = [
			"तीतुस 1:1",
			"तीतु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tkb)", () => {
		assert.equal(p.parse("फिलेमौन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tkb)", () => {
		const samples = [
			"फिलेमौन 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tkb)", () => {
		assert.equal(p.parse("इबरानिओ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इबरा 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tkb)", () => {
		const samples = [
			"इबरानिओ 1:1",
			"इबरा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tkb)", () => {
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकू 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tkb)", () => {
		const samples = [
			"याकूब 1:1",
			"याकू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tkb)", () => {
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पतर 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतर 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tkb)", () => {
		const samples = [
			"1 पतरस 1:1",
			"1 पतर 1:1",
			"1. पतरस 1:1",
			"1. पतर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tkb)", () => {
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पतर 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतर 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tkb)", () => {
		const samples = [
			"2 पतरस 1:1",
			"2 पतर 1:1",
			"2. पतरस 1:1",
			"2. पतर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tkb)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tkb)", () => {
		const samples = [
			"यहूदा 1:1",
			"यहू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tkb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tkb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यहून्‍ना - 3 यहून्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यहून्‍ना – 3 यहून्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यहून्‍ना — 3 यहून्‍ना").osis(), "1John.1-3John.1");
	});
});
