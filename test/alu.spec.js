import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/alu.js";

describe("Localized book Ruth (alu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (alu)", () => {
		assert.equal(p.parse("Rutu 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (alu)", () => {
		const samples = [
			"Rutu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (alu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (alu)", () => {
		assert.equal(p.parse("Tiona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (alu)", () => {
		const samples = [
			"Tiona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (alu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (alu)", () => {
		assert.equal(p.parse("Maki 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (alu)", () => {
		const samples = [
			"Maki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (alu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (alu)", () => {
		assert.equal(p.parse("1 Tione 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Tione 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (alu)", () => {
		const samples = [
			"1 Tione 1:1",
			"1. Tione 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (alu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (alu)", () => {
		assert.equal(p.parse("2 Tione 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Tione 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (alu)", () => {
		const samples = [
			"2 Tione 1:1",
			"2. Tione 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (alu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (alu)", () => {
		assert.equal(p.parse("3 Tione 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Tione 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (alu)", () => {
		const samples = [
			"3 Tione 1:1",
			"3. Tione 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (alu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (alu)", () => {
		assert.equal(p.parse("Korosae 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (alu)", () => {
		const samples = [
			"Korosae 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (alu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (alu)", () => {
		assert.equal(p.parse("Episasi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (alu)", () => {
		const samples = [
			"Episasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (alu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (alu)", () => {
		assert.equal(p.parse("Piripae 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (alu)", () => {
		const samples = [
			"Piripae 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (alu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (alu)", () => {
		assert.equal(p.parse("1 Tesaronaeka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaronaeka 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (alu)", () => {
		const samples = [
			"1 Tesaronaeka 1:1",
			"1. Tesaronaeka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (alu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (alu)", () => {
		assert.equal(p.parse("2 Tesaronaeka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaronaeka 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (alu)", () => {
		const samples = [
			"2 Tesaronaeka 1:1",
			"2. Tesaronaeka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (alu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (alu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Tione - 3 Tione").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Tione – 3 Tione").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Tione — 3 Tione").osis(), "1John.1-3John.1");
	});
});
