import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/swv.js";

describe("Localized book Rev (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (swv)", () => {
		assert.equal(p.parse("दरसाव 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("दरसा 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (swv)", () => {
		const samples = [
			"दरसाव 1:1",
			"दरसा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (swv)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्त 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (swv)", () => {
		const samples = [
			"मत्ती 1:1",
			"मत्त 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (swv)", () => {
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (swv)", () => {
		const samples = [
			"मरकुस 1:1",
			"मर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (swv)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (swv)", () => {
		const samples = [
			"लूका 1:1",
			"लूक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (swv)", () => {
		assert.equal(p.parse("1 यहून्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यहून्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यह 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (swv)", () => {
		const samples = [
			"1 यहून्ना 1:1",
			"1 यह 1:1",
			"1. यहून्ना 1:1",
			"1. यह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (swv)", () => {
		assert.equal(p.parse("2 यहून्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यहून्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यह 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (swv)", () => {
		const samples = [
			"2 यहून्ना 1:1",
			"2 यह 1:1",
			"2. यहून्ना 1:1",
			"2. यह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (swv)", () => {
		assert.equal(p.parse("3 यहून्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यह 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यहून्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यह 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (swv)", () => {
		const samples = [
			"3 यहून्ना 1:1",
			"3 यह 1:1",
			"3. यहून्ना 1:1",
			"3. यह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (swv)", () => {
		assert.equal(p.parse("यहून्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यह 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (swv)", () => {
		const samples = [
			"यहून्ना 1:1",
			"यह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (swv)", () => {
		assert.equal(p.parse("काम 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (swv)", () => {
		const samples = [
			"काम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (swv)", () => {
		assert.equal(p.parse("रोम 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (swv)", () => {
		const samples = [
			"रोम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (swv)", () => {
		assert.equal(p.parse("1 कुरन्थीयो 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरन्थीयो 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरन्थी 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (swv)", () => {
		const samples = [
			"1 कुरन्थीयो 1:1",
			"1 कुरन्थी 1:1",
			"1. कुरन्थीयो 1:1",
			"1. कुरन्थी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (swv)", () => {
		assert.equal(p.parse("2 कुरन्थीयो 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरन्थीयो 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरन्थी 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (swv)", () => {
		const samples = [
			"2 कुरन्थीयो 1:1",
			"2 कुरन्थी 1:1",
			"2. कुरन्थीयो 1:1",
			"2. कुरन्थी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (swv)", () => {
		assert.equal(p.parse("कलुसीयो 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कलु 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (swv)", () => {
		const samples = [
			"कलुसीयो 1:1",
			"कलु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (swv)", () => {
		assert.equal(p.parse("गलातियो 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलाति 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (swv)", () => {
		const samples = [
			"गलातियो 1:1",
			"गलाति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (swv)", () => {
		assert.equal(p.parse("इफिसुस 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (swv)", () => {
		const samples = [
			"इफिसुस 1:1",
			"इफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (swv)", () => {
		assert.equal(p.parse("फलिपी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (swv)", () => {
		const samples = [
			"फलिपी 1:1",
			"फलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (swv)", () => {
		assert.equal(p.parse("1 थिसलूनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिसलू 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिसलूनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिसलू 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (swv)", () => {
		const samples = [
			"1 थिसलूनिकी 1:1",
			"1 थिसलू 1:1",
			"1. थिसलूनिकी 1:1",
			"1. थिसलू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (swv)", () => {
		assert.equal(p.parse("2 थिसलूनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिसलू 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिसलूनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिसलू 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (swv)", () => {
		const samples = [
			"2 थिसलूनिकी 1:1",
			"2 थिसलू 1:1",
			"2. थिसलूनिकी 1:1",
			"2. थिसलू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (swv)", () => {
		assert.equal(p.parse("1 तिमूतियूस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमू 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमूतियूस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमू 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (swv)", () => {
		const samples = [
			"1 तिमूतियूस 1:1",
			"1 तिमू 1:1",
			"1. तिमूतियूस 1:1",
			"1. तिमू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (swv)", () => {
		assert.equal(p.parse("2 तिमूतियूस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमू 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमूतियूस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमू 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (swv)", () => {
		const samples = [
			"2 तिमूतियूस 1:1",
			"2 तिमू 1:1",
			"2. तिमूतियूस 1:1",
			"2. तिमू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (swv)", () => {
		assert.equal(p.parse("तितूस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तितू 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (swv)", () => {
		const samples = [
			"तितूस 1:1",
			"तितू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (swv)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (swv)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (swv)", () => {
		assert.equal(p.parse("इबरानीआ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इबरा 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (swv)", () => {
		const samples = [
			"इबरानीआ 1:1",
			"इबरा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (swv)", () => {
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकू 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (swv)", () => {
		const samples = [
			"याकूब 1:1",
			"याकू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (swv)", () => {
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (swv)", () => {
		const samples = [
			"1 पतरस 1:1",
			"1 पत 1:1",
			"1. पतरस 1:1",
			"1. पत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (swv)", () => {
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (swv)", () => {
		const samples = [
			"2 पतरस 1:1",
			"2 पत 1:1",
			"2. पतरस 1:1",
			"2. पत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (swv)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (swv)", () => {
		const samples = [
			"यहूदा 1:1",
			"यहू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (swv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (swv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यहून्ना - 3 यहून्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यहून्ना – 3 यहून्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 यहून्ना — 3 यहून्ना").osis(), "1John.1-3John.1");
	});
});
