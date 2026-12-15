import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tbf.js";

describe("Localized book Rev (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tbf)", () => {
		assert.equal(p.parse("Puek Vasangan 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tbf)", () => {
		const samples = [
			"Puek Vasangan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tbf)", () => {
		assert.equal(p.parse("Mataio 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tbf)", () => {
		const samples = [
			"Mataio 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tbf)", () => {
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tbf)", () => {
		const samples = [
			"Marko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tbf)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tbf)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tbf)", () => {
		assert.equal(p.parse("1 Ioanes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ioanes 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tbf)", () => {
		const samples = [
			"1 Ioanes 1:1",
			"1. Ioanes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tbf)", () => {
		assert.equal(p.parse("2 Ioanes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ioanes 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tbf)", () => {
		const samples = [
			"2 Ioanes 1:1",
			"2. Ioanes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tbf)", () => {
		assert.equal(p.parse("3 Ioanes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ioanes 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tbf)", () => {
		const samples = [
			"3 Ioanes 1:1",
			"3. Ioanes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tbf)", () => {
		assert.equal(p.parse("Ioanes 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tbf)", () => {
		const samples = [
			"Ioanes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tbf)", () => {
		assert.equal(p.parse("Aposol 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tbf)", () => {
		const samples = [
			"Aposol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tbf)", () => {
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tbf)", () => {
		const samples = [
			"Roma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tbf)", () => {
		assert.equal(p.parse("1 Korinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinto 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tbf)", () => {
		const samples = [
			"1 Korinto 1:1",
			"1. Korinto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tbf)", () => {
		assert.equal(p.parse("2 Korinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinto 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tbf)", () => {
		const samples = [
			"2 Korinto 1:1",
			"2. Korinto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tbf)", () => {
		assert.equal(p.parse("Kolose 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tbf)", () => {
		const samples = [
			"Kolose 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tbf)", () => {
		assert.equal(p.parse("Galatia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tbf)", () => {
		const samples = [
			"Galatia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tbf)", () => {
		assert.equal(p.parse("Epeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tbf)", () => {
		const samples = [
			"Epeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tbf)", () => {
		assert.equal(p.parse("Pilippoi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tbf)", () => {
		const samples = [
			"Pilippoi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tbf)", () => {
		assert.equal(p.parse("1 Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tbf)", () => {
		const samples = [
			"1 Tesalonika 1:1",
			"1. Tesalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tbf)", () => {
		assert.equal(p.parse("2 Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tbf)", () => {
		const samples = [
			"2 Tesalonika 1:1",
			"2. Tesalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tbf)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tbf)", () => {
		const samples = [
			"1 Timote 1:1",
			"1. Timote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tbf)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tbf)", () => {
		const samples = [
			"2 Timote 1:1",
			"2. Timote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tbf)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tbf)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tbf)", () => {
		assert.equal(p.parse("Pilemon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tbf)", () => {
		const samples = [
			"Pilemon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tbf)", () => {
		assert.equal(p.parse("Iburu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tbf)", () => {
		const samples = [
			"Iburu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tbf)", () => {
		assert.equal(p.parse("Iakobo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tbf)", () => {
		const samples = [
			"Iakobo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tbf)", () => {
		assert.equal(p.parse("1 Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petro 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tbf)", () => {
		const samples = [
			"1 Petro 1:1",
			"1. Petro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tbf)", () => {
		assert.equal(p.parse("2 Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petro 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tbf)", () => {
		const samples = [
			"2 Petro 1:1",
			"2. Petro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tbf)", () => {
		assert.equal(p.parse("Iuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tbf)", () => {
		const samples = [
			"Iuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tbf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tbf)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioanes - 3 Ioanes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioanes – 3 Ioanes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioanes — 3 Ioanes").osis(), "1John.1-3John.1");
	});
});
