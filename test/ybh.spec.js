import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ybh.js";

describe("Localized book Rev (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ybh)", () => {
		assert.equal(p.parse("पार्कास 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("पार 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ybh)", () => {
		const samples = [
			"पार्कास 1:1",
			"पार 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ybh)", () => {
		assert.equal(p.parse("मात्‍ति 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ybh)", () => {
		const samples = [
			"मात्‍ति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ybh)", () => {
		assert.equal(p.parse("मार्कुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मार्कु 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ybh)", () => {
		const samples = [
			"मार्कुस 1:1",
			"मार्कु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ybh)", () => {
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ybh)", () => {
		const samples = [
			"लुका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ybh)", () => {
		assert.equal(p.parse("१ युहान्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ यु 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युहान्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यु 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ybh)", () => {
		const samples = [
			"१ युहान्‍ना 1:1",
			"१ यु 1:1",
			"१. युहान्‍ना 1:1",
			"१. यु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ybh)", () => {
		assert.equal(p.parse("२ युहान्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ यु 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युहान्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यु 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ybh)", () => {
		const samples = [
			"२ युहान्‍ना 1:1",
			"२ यु 1:1",
			"२. युहान्‍ना 1:1",
			"२. यु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ybh)", () => {
		assert.equal(p.parse("३ युहान्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ यु 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. युहान्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. यु 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ybh)", () => {
		const samples = [
			"३ युहान्‍ना 1:1",
			"३ यु 1:1",
			"३. युहान्‍ना 1:1",
			"३. यु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ybh)", () => {
		assert.equal(p.parse("युहान्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("युहा 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ybh)", () => {
		const samples = [
			"युहान्‍ना 1:1",
			"युहा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ybh)", () => {
		assert.equal(p.parse("सेगुम्‍पाक 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("सेगुम 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ybh)", () => {
		const samples = [
			"सेगुम्‍पाक 1:1",
			"सेगुम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ybh)", () => {
		assert.equal(p.parse("रोमि 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ybh)", () => {
		const samples = [
			"रोमि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ybh)", () => {
		assert.equal(p.parse("१ कोरिन्‍थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ को 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरिन्‍थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. को 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ybh)", () => {
		const samples = [
			"१ कोरिन्‍थि 1:1",
			"१ को 1:1",
			"१. कोरिन्‍थि 1:1",
			"१. को 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ybh)", () => {
		assert.equal(p.parse("२ कोरिन्‍थि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ को 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरिन्‍थि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. को 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ybh)", () => {
		const samples = [
			"२ कोरिन्‍थि 1:1",
			"२ को 1:1",
			"२. कोरिन्‍थि 1:1",
			"२. को 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ybh)", () => {
		assert.equal(p.parse("कालास्‍सि 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("काला 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ybh)", () => {
		const samples = [
			"कालास्‍सि 1:1",
			"काला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ybh)", () => {
		assert.equal(p.parse("गालाति 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गाला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ybh)", () => {
		const samples = [
			"गालाति 1:1",
			"गाला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ybh)", () => {
		assert.equal(p.parse("एफिसि 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ybh)", () => {
		const samples = [
			"एफिसि 1:1",
			"एफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ybh)", () => {
		assert.equal(p.parse("फिलिप्‍पि 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ybh)", () => {
		const samples = [
			"फिलिप्‍पि 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ybh)", () => {
		assert.equal(p.parse("१ थेस्‍लोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस्‍लोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ybh)", () => {
		const samples = [
			"१ थेस्‍लोनिकि 1:1",
			"१ थेस 1:1",
			"१. थेस्‍लोनिकि 1:1",
			"१. थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ybh)", () => {
		assert.equal(p.parse("२ थेस्‍लोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस्‍लोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ybh)", () => {
		const samples = [
			"२ थेस्‍लोनिकि 1:1",
			"२ थेस 1:1",
			"२. थेस्‍लोनिकि 1:1",
			"२. थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ybh)", () => {
		assert.equal(p.parse("१ तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमो 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ybh)", () => {
		const samples = [
			"१ तिमोथि 1:1",
			"१ तिमो 1:1",
			"१. तिमोथि 1:1",
			"१. तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ybh)", () => {
		assert.equal(p.parse("२ तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमो 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ybh)", () => {
		const samples = [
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
describe("Localized book Titus (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ybh)", () => {
		assert.equal(p.parse("तितास 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तिता 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ybh)", () => {
		const samples = [
			"तितास 1:1",
			"तिता 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ybh)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिल 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ybh)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ybh)", () => {
		assert.equal(p.parse("हिब्‍रु 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ybh)", () => {
		const samples = [
			"हिब्‍रु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ybh)", () => {
		assert.equal(p.parse("याकुब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकु 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ybh)", () => {
		const samples = [
			"याकुब 1:1",
			"याकु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ybh)", () => {
		assert.equal(p.parse("१ पात्‍तुरुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पात्‍तु 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पात्‍तुरुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पात्‍तु 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ybh)", () => {
		const samples = [
			"१ पात्‍तुरुस 1:1",
			"१ पात्‍तु 1:1",
			"१. पात्‍तुरुस 1:1",
			"१. पात्‍तु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ybh)", () => {
		assert.equal(p.parse("२ पात्‍तुरुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पात्‍तु 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पात्‍तुरुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पात्‍तु 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ybh)", () => {
		const samples = [
			"२ पात्‍तुरुस 1:1",
			"२ पात्‍तु 1:1",
			"२. पात्‍तुरुस 1:1",
			"२. पात्‍तु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ybh)", () => {
		assert.equal(p.parse("याहुदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("याहु 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ybh)", () => {
		const samples = [
			"याहुदा 1:1",
			"याहु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ybh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ybh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहान्‍ना - ३ युहान्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहान्‍ना – ३ युहान्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहान्‍ना — ३ युहान्‍ना").osis(), "1John.1-3John.1");
	});
});
