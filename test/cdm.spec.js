import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/cdm.js";

describe("Localized book Rev (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (cdm)", () => {
		assert.equal(p.parse("प्रकाश 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (cdm)", () => {
		const samples = [
			"प्रकाश 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (cdm)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (cdm)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (cdm)", () => {
		assert.equal(p.parse("मर्‌कस् 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्‌कुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्‌क 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (cdm)", () => {
		const samples = [
			"मर्‌कस् 1:1",
			"मर्‌कुस 1:1",
			"मर्‌क 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (cdm)", () => {
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लुक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (cdm)", () => {
		const samples = [
			"लुका 1:1",
			"लुक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (cdm)", () => {
		assert.equal(p.parse("१ युहना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युहना 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (cdm)", () => {
		const samples = [
			"१ युहना 1:1",
			"१. युहना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (cdm)", () => {
		assert.equal(p.parse("२ युहना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युहना 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (cdm)", () => {
		const samples = [
			"२ युहना 1:1",
			"२. युहना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (cdm)", () => {
		assert.equal(p.parse("३ युहना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. युहना 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (cdm)", () => {
		const samples = [
			"३ युहना 1:1",
			"३. युहना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (cdm)", () => {
		assert.equal(p.parse("युहना 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (cdm)", () => {
		const samples = [
			"युहना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (cdm)", () => {
		assert.equal(p.parse("प्रेरीत् 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("खबरदुत 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("खबर 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (cdm)", () => {
		const samples = [
			"प्रेरीत् 1:1",
			"खबरदुत 1:1",
			"खबर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (cdm)", () => {
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (cdm)", () => {
		const samples = [
			"रोमी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (cdm)", () => {
		assert.equal(p.parse("१ कोरीन्‍थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरीन्‍थी 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (cdm)", () => {
		const samples = [
			"१ कोरीन्‍थी 1:1",
			"१. कोरीन्‍थी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (cdm)", () => {
		assert.equal(p.parse("२ कोरीन्‍थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरीन्‍थी 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (cdm)", () => {
		const samples = [
			"२ कोरीन्‍थी 1:1",
			"२. कोरीन्‍थी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (cdm)", () => {
		assert.equal(p.parse("कोलसी 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (cdm)", () => {
		const samples = [
			"कोलसी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (cdm)", () => {
		assert.equal(p.parse("गालाती 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (cdm)", () => {
		const samples = [
			"गालाती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (cdm)", () => {
		assert.equal(p.parse("एफेसस् 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (cdm)", () => {
		const samples = [
			"एफेसस् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (cdm)", () => {
		assert.equal(p.parse("फीलीपी 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (cdm)", () => {
		const samples = [
			"फीलीपी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (cdm)", () => {
		assert.equal(p.parse("१ थेसालोनीका 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेसलोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेसालोनीका 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेसलोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१थेस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (cdm)", () => {
		const samples = [
			"१ थेसालोनीका 1:1",
			"१ थेसलोनिकि 1:1",
			"१. थेसालोनीका 1:1",
			"१. थेसलोनिकि 1:1",
			"१थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (cdm)", () => {
		assert.equal(p.parse("२ थेसालोनीका 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेसलोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेसालोनीका 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेसलोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२थेस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (cdm)", () => {
		const samples = [
			"२ थेसालोनीका 1:1",
			"२ थेसलोनिकि 1:1",
			"२. थेसालोनीका 1:1",
			"२. थेसलोनिकि 1:1",
			"२थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (cdm)", () => {
		assert.equal(p.parse("१ तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तीमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तीमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१तिमो 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (cdm)", () => {
		const samples = [
			"१ तिमोथि 1:1",
			"१ तीमोथी 1:1",
			"१. तिमोथि 1:1",
			"१. तीमोथी 1:1",
			"१तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (cdm)", () => {
		assert.equal(p.parse("२ तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तीमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तीमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२तिमो 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (cdm)", () => {
		const samples = [
			"२ तिमोथि 1:1",
			"२ तीमोथी 1:1",
			"२. तिमोथि 1:1",
			"२. तीमोथी 1:1",
			"२तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (cdm)", () => {
		assert.equal(p.parse("तीतस् 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तितस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तित 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (cdm)", () => {
		const samples = [
			"तीतस् 1:1",
			"तितस 1:1",
			"तित 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (cdm)", () => {
		assert.equal(p.parse("फीलेमोन् 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (cdm)", () => {
		const samples = [
			"फीलेमोन् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (cdm)", () => {
		assert.equal(p.parse("हेब्रैनी 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (cdm)", () => {
		const samples = [
			"हेब्रैनी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (cdm)", () => {
		assert.equal(p.parse("याकुब् 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (cdm)", () => {
		const samples = [
			"याकुब् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (cdm)", () => {
		assert.equal(p.parse("१ पत्रुस् 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्रुस् 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (cdm)", () => {
		const samples = [
			"१ पत्रुस् 1:1",
			"१. पत्रुस् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (cdm)", () => {
		assert.equal(p.parse("२ पत्रुस् 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्रुस् 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (cdm)", () => {
		const samples = [
			"२ पत्रुस् 1:1",
			"२. पत्रुस् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (cdm)", () => {
		assert.equal(p.parse("यहुदा 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (cdm)", () => {
		const samples = [
			"यहुदा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (cdm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (cdm)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहना - ३ युहना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहना – ३ युहना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहना — ३ युहना").osis(), "1John.1-3John.1");
	});
});
