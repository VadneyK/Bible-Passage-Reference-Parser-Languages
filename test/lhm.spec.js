import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lhm.js";

describe("Localized book Rev (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lhm)", () => {
		assert.equal(p.parse("ॱसाल्‍केत् 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ॱसाल् 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lhm)", () => {
		const samples = [
			"ॱसाल्‍केत् 1:1",
			"ॱसाल् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lhm)", () => {
		assert.equal(p.parse("मत्‍ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lhm)", () => {
		const samples = [
			"मत्‍ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lhm)", () => {
		assert.equal(p.parse("मर्कुस् 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्क 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lhm)", () => {
		const samples = [
			"मर्कुस् 1:1",
			"मर्क 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lhm)", () => {
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लुक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lhm)", () => {
		const samples = [
			"लुका 1:1",
			"लुक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lhm)", () => {
		assert.equal(p.parse("१ युहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ युह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युह 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lhm)", () => {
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
describe("Localized book 2John (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lhm)", () => {
		assert.equal(p.parse("२ युहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ युह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युह 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lhm)", () => {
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
describe("Localized book 3John (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lhm)", () => {
		assert.equal(p.parse("३ युहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ युह 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. युहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. युह 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lhm)", () => {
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
describe("Localized book John (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lhm)", () => {
		assert.equal(p.parse("युहन्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("युह 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lhm)", () => {
		const samples = [
			"युहन्‍ना 1:1",
			"युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lhm)", () => {
		assert.equal(p.parse("ठीक्‍नल 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ठीक् 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lhm)", () => {
		const samples = [
			"ठीक्‍नल 1:1",
			"ठीक् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lhm)", () => {
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोम 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lhm)", () => {
		const samples = [
			"रोमी 1:1",
			"रोम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lhm)", () => {
		assert.equal(p.parse("१ कोरीन्‍थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरीन्‍थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोर 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lhm)", () => {
		const samples = [
			"१ कोरीन्‍थी 1:1",
			"१ कोर 1:1",
			"१. कोरीन्‍थी 1:1",
			"१. कोर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lhm)", () => {
		assert.equal(p.parse("२ कोरीन्‍थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ कोर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरीन्‍थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोर 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lhm)", () => {
		const samples = [
			"२ कोरीन्‍थी 1:1",
			"२ कोर 1:1",
			"२. कोरीन्‍थी 1:1",
			"२. कोर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lhm)", () => {
		assert.equal(p.parse("कलस्‍सी 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कल 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lhm)", () => {
		const samples = [
			"कलस्‍सी 1:1",
			"कल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lhm)", () => {
		assert.equal(p.parse("गलाती 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lhm)", () => {
		const samples = [
			"गलाती 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lhm)", () => {
		assert.equal(p.parse("एफीसस् 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफी 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lhm)", () => {
		const samples = [
			"एफीसस् 1:1",
			"एफी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lhm)", () => {
		assert.equal(p.parse("फीलीप्‍पी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फीली 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lhm)", () => {
		const samples = [
			"फीलीप्‍पी 1:1",
			"फीली 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lhm)", () => {
		assert.equal(p.parse("१ थीस्‍सलोनीका 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थीस्‍स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थीस्‍सलोनीका 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थीस्‍स 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lhm)", () => {
		const samples = [
			"१ थीस्‍सलोनीका 1:1",
			"१ थीस्‍स 1:1",
			"१. थीस्‍सलोनीका 1:1",
			"१. थीस्‍स 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lhm)", () => {
		assert.equal(p.parse("२ थीस्‍सलोनीका 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थीस्‍स 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थीस्‍सलोनीका 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थीस्‍स 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lhm)", () => {
		const samples = [
			"२ थीस्‍सलोनीका 1:1",
			"२ थीस्‍स 1:1",
			"२. थीस्‍सलोनीका 1:1",
			"२. थीस्‍स 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lhm)", () => {
		assert.equal(p.parse("१ तीमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तीमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तीमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तीमो 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lhm)", () => {
		const samples = [
			"१ तीमोथी 1:1",
			"१ तीमो 1:1",
			"१. तीमोथी 1:1",
			"१. तीमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lhm)", () => {
		assert.equal(p.parse("२ तीमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तीमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तीमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तीमो 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lhm)", () => {
		const samples = [
			"२ तीमोथी 1:1",
			"२ तीमो 1:1",
			"२. तीमोथी 1:1",
			"२. तीमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lhm)", () => {
		assert.equal(p.parse("तीतस् 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीत 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lhm)", () => {
		const samples = [
			"तीतस् 1:1",
			"तीत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lhm)", () => {
		assert.equal(p.parse("फीलेमोन् 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फीले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lhm)", () => {
		const samples = [
			"फीलेमोन् 1:1",
			"फीले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lhm)", () => {
		assert.equal(p.parse("हीब्रु 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lhm)", () => {
		const samples = [
			"हीब्रु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lhm)", () => {
		assert.equal(p.parse("याकुब् 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याक 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lhm)", () => {
		const samples = [
			"याकुब् 1:1",
			"याक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lhm)", () => {
		assert.equal(p.parse("१ पत्रुस् 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्रुस् 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्र 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lhm)", () => {
		const samples = [
			"१ पत्रुस् 1:1",
			"१ पत्र 1:1",
			"१. पत्रुस् 1:1",
			"१. पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lhm)", () => {
		assert.equal(p.parse("२ पत्रुस् 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्रुस् 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्र 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lhm)", () => {
		const samples = [
			"२ पत्रुस् 1:1",
			"२ पत्र 1:1",
			"२. पत्रुस् 1:1",
			"२. पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lhm)", () => {
		assert.equal(p.parse("यहुदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहु 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lhm)", () => {
		const samples = [
			"यहुदा 1:1",
			"यहु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lhm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lhm)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना - ३ युहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना – ३ युहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना — ३ युहन्‍ना").osis(), "1John.1-3John.1");
	});
});
