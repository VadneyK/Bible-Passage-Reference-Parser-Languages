import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tdh.js";

describe("Localized book Rev (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tdh)", () => {
		assert.equal(p.parse("रेम्‍बेट्‌मिडिम ल्‍वा 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("रेम्बे 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tdh)", () => {
		const samples = [
			"रेम्‍बेट्‌मिडिम ल्‍वा 1:1",
			"रेम्बे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tdh)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tdh)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tdh)", () => {
		assert.equal(p.parse("मर्कूस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्क 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tdh)", () => {
		const samples = [
			"मर्कूस 1:1",
			"मर्क 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tdh)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tdh)", () => {
		const samples = [
			"लूका 1:1",
			"लूक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tdh)", () => {
		assert.equal(p.parse("१ यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ यूह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूह 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tdh)", () => {
		const samples = [
			"१ यूहन्‍ना 1:1",
			"१ यूह 1:1",
			"१. यूहन्‍ना 1:1",
			"१. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tdh)", () => {
		assert.equal(p.parse("२ यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ यूह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूह 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tdh)", () => {
		const samples = [
			"२ यूहन्‍ना 1:1",
			"२ यूह 1:1",
			"२. यूहन्‍ना 1:1",
			"२. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tdh)", () => {
		assert.equal(p.parse("३ यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ यूह 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. यूह 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tdh)", () => {
		const samples = [
			"३ यूहन्‍ना 1:1",
			"३ यूह 1:1",
			"३. यूहन्‍ना 1:1",
			"३. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tdh)", () => {
		assert.equal(p.parse("यूहन्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूह 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tdh)", () => {
		const samples = [
			"यूहन्‍ना 1:1",
			"यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tdh)", () => {
		assert.equal(p.parse("थु़र्मा 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tdh)", () => {
		const samples = [
			"थु़र्मा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tdh)", () => {
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोम 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tdh)", () => {
		const samples = [
			"रोमी 1:1",
			"रोम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tdh)", () => {
		assert.equal(p.parse("१ कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोर 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tdh)", () => {
		const samples = [
			"१ कोरिन्थी 1:1",
			"१ कोर 1:1",
			"१. कोरिन्थी 1:1",
			"१. कोर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tdh)", () => {
		assert.equal(p.parse("२ कोरिन्‍थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ कोर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरिन्‍थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोर 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tdh)", () => {
		const samples = [
			"२ कोरिन्‍थी 1:1",
			"२ कोर 1:1",
			"२. कोरिन्‍थी 1:1",
			"२. कोर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tdh)", () => {
		assert.equal(p.parse("कलस्‍सी 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कल 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tdh)", () => {
		const samples = [
			"कलस्‍सी 1:1",
			"कल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tdh)", () => {
		assert.equal(p.parse("गलाती 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tdh)", () => {
		const samples = [
			"गलाती 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tdh)", () => {
		assert.equal(p.parse("एफिसी 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tdh)", () => {
		const samples = [
			"एफिसी 1:1",
			"एफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tdh)", () => {
		assert.equal(p.parse("फिलिप्‍पी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tdh)", () => {
		const samples = [
			"फिलिप्‍पी 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tdh)", () => {
		assert.equal(p.parse("१ थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tdh)", () => {
		const samples = [
			"१ थेसलोनिकी 1:1",
			"१ थेस 1:1",
			"१. थेसलोनिकी 1:1",
			"१. थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tdh)", () => {
		assert.equal(p.parse("२ थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tdh)", () => {
		const samples = [
			"२ थेसलोनिकी 1:1",
			"२ थेस 1:1",
			"२. थेसलोनिकी 1:1",
			"२. थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tdh)", () => {
		assert.equal(p.parse("१ तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमो 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tdh)", () => {
		const samples = [
			"१ तिमोथी 1:1",
			"१ तिमो 1:1",
			"१. तिमोथी 1:1",
			"१. तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tdh)", () => {
		assert.equal(p.parse("२ तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमो 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tdh)", () => {
		const samples = [
			"२ तिमोथी 1:1",
			"२ तिमो 1:1",
			"२. तिमोथी 1:1",
			"२. तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tdh)", () => {
		assert.equal(p.parse("तीतस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीत 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tdh)", () => {
		const samples = [
			"तीतस 1:1",
			"तीत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tdh)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tdh)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tdh)", () => {
		assert.equal(p.parse("हिब्रू 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("हिब 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tdh)", () => {
		const samples = [
			"हिब्रू 1:1",
			"हिब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tdh)", () => {
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याक 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tdh)", () => {
		const samples = [
			"याकूब 1:1",
			"याक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tdh)", () => {
		assert.equal(p.parse("१ पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्र 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tdh)", () => {
		const samples = [
			"१ पत्रुस 1:1",
			"१ पत्र 1:1",
			"१. पत्रुस 1:1",
			"१. पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tdh)", () => {
		assert.equal(p.parse("२ पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्र 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tdh)", () => {
		const samples = [
			"२ पत्रुस 1:1",
			"२ पत्र 1:1",
			"२. पत्रुस 1:1",
			"२. पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tdh)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tdh)", () => {
		const samples = [
			"यहूदा 1:1",
			"यहू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tdh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ यूहन्‍ना - ३ यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ यूहन्‍ना – ३ यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ यूहन्‍ना — ३ यूहन्‍ना").osis(), "1John.1-3John.1");
	});
});
