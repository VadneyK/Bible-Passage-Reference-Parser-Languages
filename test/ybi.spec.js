import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ybi.js";

describe("Localized book Rev (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ybi)", () => {
		assert.equal(p.parse("परकास 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("परका 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ybi)", () => {
		const samples = [
			"परकास 1:1",
			"परका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ybi)", () => {
		assert.equal(p.parse("मत्‍ति 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ybi)", () => {
		const samples = [
			"मत्‍ति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ybi)", () => {
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ybi)", () => {
		const samples = [
			"मरकुस 1:1",
			"मर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ybi)", () => {
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लुक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ybi)", () => {
		const samples = [
			"लुका 1:1",
			"लुक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ybi)", () => {
		assert.equal(p.parse("१ युहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ युह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युह 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ybi)", () => {
		const samples = [
			"१ युहन्‍ना 1:1",
			"१ युह 1:1",
			"१. युहन्‍ना 1:1",
			"१. युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ybi)", () => {
		assert.equal(p.parse("२ युहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ युह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युह 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ybi)", () => {
		const samples = [
			"२ युहन्‍ना 1:1",
			"२ युह 1:1",
			"२. युहन्‍ना 1:1",
			"२. युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ybi)", () => {
		assert.equal(p.parse("३ युहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ युह 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. युहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. युह 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ybi)", () => {
		const samples = [
			"३ युहन्‍ना 1:1",
			"३ युह 1:1",
			"३. युहन्‍ना 1:1",
			"३. युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ybi)", () => {
		assert.equal(p.parse("युहन्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("युह 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ybi)", () => {
		const samples = [
			"युहन्‍ना 1:1",
			"युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ybi)", () => {
		assert.equal(p.parse("एप्‍पा चोङ्‌सा 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ए.चो 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ybi)", () => {
		const samples = [
			"एप्‍पा चोङ्‌सा 1:1",
			"ए.चो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ybi)", () => {
		assert.equal(p.parse("रोमि 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोम 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ybi)", () => {
		const samples = [
			"रोमि 1:1",
			"रोम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ybi)", () => {
		assert.equal(p.parse("१ कोरिन्‍थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरिन्‍थि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोर 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ybi)", () => {
		const samples = [
			"१ कोरिन्‍थि 1:1",
			"१ कोर 1:1",
			"१. कोरिन्‍थि 1:1",
			"१. कोर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ybi)", () => {
		assert.equal(p.parse("२ कोरिन्‍थि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ कोर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरिन्‍थि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोर 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ybi)", () => {
		const samples = [
			"२ कोरिन्‍थि 1:1",
			"२ कोर 1:1",
			"२. कोरिन्‍थि 1:1",
			"२. कोर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ybi)", () => {
		assert.equal(p.parse("कलस्‍सि 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कल 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ybi)", () => {
		const samples = [
			"कलस्‍सि 1:1",
			"कल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ybi)", () => {
		assert.equal(p.parse("गलाति 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ybi)", () => {
		const samples = [
			"गलाति 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ybi)", () => {
		assert.equal(p.parse("एफिसि 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ybi)", () => {
		const samples = [
			"एफिसि 1:1",
			"एफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ybi)", () => {
		assert.equal(p.parse("फिलिप्‍पि 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ybi)", () => {
		const samples = [
			"फिलिप्‍पि 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ybi)", () => {
		assert.equal(p.parse("१ थेस्‍लोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस्‍लोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ybi)", () => {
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
describe("Localized book 2Thess (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ybi)", () => {
		assert.equal(p.parse("२ थेस्‍लोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस्‍लोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ybi)", () => {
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
describe("Localized book 1Tim (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ybi)", () => {
		assert.equal(p.parse("१ तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमो 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ybi)", () => {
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
describe("Localized book 2Tim (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ybi)", () => {
		assert.equal(p.parse("२ तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमो 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ybi)", () => {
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
describe("Localized book Titus (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ybi)", () => {
		assert.equal(p.parse("तितस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तित 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ybi)", () => {
		const samples = [
			"तितस 1:1",
			"तित 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ybi)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ybi)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ybi)", () => {
		assert.equal(p.parse("हिब्‍रु 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ybi)", () => {
		const samples = [
			"हिब्‍रु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ybi)", () => {
		assert.equal(p.parse("याकुब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकु 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ybi)", () => {
		const samples = [
			"याकुब 1:1",
			"याकु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ybi)", () => {
		assert.equal(p.parse("१ पत्‍रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत्‍रु 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्‍रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्‍रु 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ybi)", () => {
		const samples = [
			"१ पत्‍रुस 1:1",
			"१ पत्‍रु 1:1",
			"१. पत्‍रुस 1:1",
			"१. पत्‍रु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ybi)", () => {
		assert.equal(p.parse("२ पत्‍रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत्‍रु 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्‍रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्‍रु 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ybi)", () => {
		const samples = [
			"२ पत्‍रुस 1:1",
			"२ पत्‍रु 1:1",
			"२. पत्‍रुस 1:1",
			"२. पत्‍रु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ybi)", () => {
		assert.equal(p.parse("यहुदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहु 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ybi)", () => {
		const samples = [
			"यहुदा 1:1",
			"यहु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ybi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ybi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना - ३ युहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना – ३ युहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना — ३ युहन्‍ना").osis(), "1John.1-3John.1");
	});
});
