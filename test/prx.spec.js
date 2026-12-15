import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/prx.js";

describe("Localized book Rev (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (prx)", () => {
		assert.equal(p.parse("Khyenluks 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (prx)", () => {
		const samples = [
			"Khyenluks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (prx)", () => {
		assert.equal(p.parse("Matthaisioi Phrinzangpo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (prx)", () => {
		const samples = [
			"Matthaisioi Phrinzangpo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (prx)", () => {
		assert.equal(p.parse("Markosi Phrinzangpo 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (prx)", () => {
		const samples = [
			"Markosi Phrinzangpo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (prx)", () => {
		assert.equal(p.parse("Lukasi Phrinzangpo 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (prx)", () => {
		const samples = [
			"Lukasi Phrinzangpo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (prx)", () => {
		assert.equal(p.parse("III Yoannes 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (prx)", () => {
		const samples = [
			"III Yoannes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (prx)", () => {
		assert.equal(p.parse("I Yoannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yoannes 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (prx)", () => {
		const samples = [
			"I Yoannes 1:1",
			"I. Yoannes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (prx)", () => {
		assert.equal(p.parse("II Yoannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Y 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yoannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Y 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (prx)", () => {
		const samples = [
			"II Yoannes 1:1",
			"II Y 1:1",
			"II. Yoannes 1:1",
			"II. Y 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (prx)", () => {
		assert.equal(p.parse("Yoannesi Phrinzangpo 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (prx)", () => {
		const samples = [
			"Yoannesi Phrinzangpo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (prx)", () => {
		assert.equal(p.parse("Narpa Phingchaun 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (prx)", () => {
		const samples = [
			"Narpa Phingchaun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (prx)", () => {
		assert.equal(p.parse("Romapaun 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (prx)", () => {
		const samples = [
			"Romapaun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (prx)", () => {
		assert.equal(p.parse("I Korinthyapaun 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinthyapaun 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (prx)", () => {
		const samples = [
			"I Korinthyapaun 1:1",
			"I. Korinthyapaun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (prx)", () => {
		assert.equal(p.parse("II Korinthyapaun 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinthyapaun 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (prx)", () => {
		const samples = [
			"II Korinthyapaun 1:1",
			"II. Korinthyapaun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (prx)", () => {
		assert.equal(p.parse("Kolossyapaun 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (prx)", () => {
		const samples = [
			"Kolossyapaun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (prx)", () => {
		assert.equal(p.parse("Galatyapaun 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (prx)", () => {
		const samples = [
			"Galatyapaun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (prx)", () => {
		assert.equal(p.parse("Ephesyapaun 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (prx)", () => {
		const samples = [
			"Ephesyapaun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (prx)", () => {
		assert.equal(p.parse("Philippyapaun 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (prx)", () => {
		const samples = [
			"Philippyapaun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (prx)", () => {
		assert.equal(p.parse("I Thessalonikyapaun 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thessalonikyapaun 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (prx)", () => {
		const samples = [
			"I Thessalonikyapaun 1:1",
			"I. Thessalonikyapaun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (prx)", () => {
		assert.equal(p.parse("II Thessalonikyapaun 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thessalonikyapaun 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (prx)", () => {
		const samples = [
			"II Thessalonikyapaun 1:1",
			"II. Thessalonikyapaun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (prx)", () => {
		assert.equal(p.parse("I Timotheos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timotheos 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (prx)", () => {
		const samples = [
			"I Timotheos 1:1",
			"I. Timotheos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (prx)", () => {
		assert.equal(p.parse("II Timotheos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timotheos 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (prx)", () => {
		const samples = [
			"II Timotheos 1:1",
			"II. Timotheos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (prx)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (prx)", () => {
		const samples = [
			"Titus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (prx)", () => {
		assert.equal(p.parse("Philemon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (prx)", () => {
		const samples = [
			"Philemon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (prx)", () => {
		assert.equal(p.parse("Heberpaun 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (prx)", () => {
		const samples = [
			"Heberpaun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (prx)", () => {
		assert.equal(p.parse("Yaqobos 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (prx)", () => {
		const samples = [
			"Yaqobos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (prx)", () => {
		assert.equal(p.parse("I Petros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petros 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (prx)", () => {
		const samples = [
			"I Petros 1:1",
			"I. Petros 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (prx)", () => {
		assert.equal(p.parse("II Petros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petros 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (prx)", () => {
		const samples = [
			"II Petros 1:1",
			"II. Petros 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (prx)", () => {
		assert.equal(p.parse("Yude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (prx)", () => {
		const samples = [
			"Yude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (prx)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (prx)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (prx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (prx)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Yoannes - III Yoannes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Yoannes – III Yoannes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Yoannes — III Yoannes").osis(), "1John.1-3John.1");
	});
});
