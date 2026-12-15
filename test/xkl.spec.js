import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/xkl.js";

describe("Localized book Rev (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (xkl)", () => {
		assert.equal(p.parse("Puyan Luha’ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (xkl)", () => {
		const samples = [
			"Puyan Luha’ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (xkl)", () => {
		assert.equal(p.parse("Matius 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (xkl)", () => {
		const samples = [
			"Matius 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (xkl)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (xkl)", () => {
		const samples = [
			"Markus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (xkl)", () => {
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (xkl)", () => {
		const samples = [
			"Lukas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (xkl)", () => {
		assert.equal(p.parse("1 Yaya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yaya 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (xkl)", () => {
		const samples = [
			"1 Yaya 1:1",
			"1. Yaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (xkl)", () => {
		assert.equal(p.parse("2 Yaya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yaya 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (xkl)", () => {
		const samples = [
			"2 Yaya 1:1",
			"2. Yaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (xkl)", () => {
		assert.equal(p.parse("3 Yaya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yaya 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (xkl)", () => {
		const samples = [
			"3 Yaya 1:1",
			"3. Yaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (xkl)", () => {
		assert.equal(p.parse("Yaya 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (xkl)", () => {
		const samples = [
			"Yaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (xkl)", () => {
		assert.equal(p.parse("Pemuyan Lawa Injil 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Pemuyan 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (xkl)", () => {
		const samples = [
			"Pemuyan Lawa Injil 1:1",
			"Pemuyan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (xkl)", () => {
		assert.equal(p.parse("Rum 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (xkl)", () => {
		const samples = [
			"Rum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (xkl)", () => {
		assert.equal(p.parse("1 Kurintus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kurintus 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (xkl)", () => {
		const samples = [
			"1 Kurintus 1:1",
			"1. Kurintus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (xkl)", () => {
		assert.equal(p.parse("2 Kurintus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kurintus 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (xkl)", () => {
		const samples = [
			"2 Kurintus 1:1",
			"2. Kurintus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (xkl)", () => {
		assert.equal(p.parse("Kuluse 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (xkl)", () => {
		const samples = [
			"Kuluse 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (xkl)", () => {
		assert.equal(p.parse("Galatia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (xkl)", () => {
		const samples = [
			"Galatia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (xkl)", () => {
		assert.equal(p.parse("Ipesus 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (xkl)", () => {
		const samples = [
			"Ipesus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (xkl)", () => {
		assert.equal(p.parse("Pilipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (xkl)", () => {
		const samples = [
			"Pilipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (xkl)", () => {
		assert.equal(p.parse("1 Tesalunika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalunika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (xkl)", () => {
		const samples = [
			"1 Tesalunika 1:1",
			"1. Tesalunika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (xkl)", () => {
		assert.equal(p.parse("2 Tesalunika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalunika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (xkl)", () => {
		const samples = [
			"2 Tesalunika 1:1",
			"2. Tesalunika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (xkl)", () => {
		assert.equal(p.parse("1 Timutius 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timutus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timutius 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timutus 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (xkl)", () => {
		const samples = [
			"1 Timutius 1:1",
			"1 Timutus 1:1",
			"1. Timutius 1:1",
			"1. Timutus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (xkl)", () => {
		assert.equal(p.parse("2 Timutius 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timutus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timutius 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timutus 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (xkl)", () => {
		const samples = [
			"2 Timutius 1:1",
			"2 Timutus 1:1",
			"2. Timutius 1:1",
			"2. Timutus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (xkl)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (xkl)", () => {
		const samples = [
			"Titus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (xkl)", () => {
		assert.equal(p.parse("Pilimun 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (xkl)", () => {
		const samples = [
			"Pilimun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (xkl)", () => {
		assert.equal(p.parse("Iberani 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (xkl)", () => {
		const samples = [
			"Iberani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (xkl)", () => {
		assert.equal(p.parse("Yakup 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (xkl)", () => {
		const samples = [
			"Yakup 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (xkl)", () => {
		assert.equal(p.parse("1 Peterus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peterus 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (xkl)", () => {
		const samples = [
			"1 Peterus 1:1",
			"1. Peterus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (xkl)", () => {
		assert.equal(p.parse("2 Peterus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peterus 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (xkl)", () => {
		const samples = [
			"2 Peterus 1:1",
			"2. Peterus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (xkl)", () => {
		assert.equal(p.parse("Yahuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (xkl)", () => {
		const samples = [
			"Yahuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (xkl)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (xkl)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (xkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (xkl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yaya - 3 Yaya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yaya – 3 Yaya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yaya — 3 Yaya").osis(), "1John.1-3John.1");
	});
});
