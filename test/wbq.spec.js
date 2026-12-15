import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/wbq.js";

describe("Localized book Mark (wbq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (wbq)", () => {
		assert.equal(p.parse("मार्क 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (wbq)", () => {
		const samples = [
			"मार्क 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (wbq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (wbq)", () => {
		assert.equal(p.parse("लूक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (wbq)", () => {
		const samples = [
			"लूक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (wbq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (wbq)", () => {
		assert.equal(p.parse("प्रेषित 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (wbq)", () => {
		const samples = [
			"प्रेषित 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (wbq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (wbq)", () => {
		assert.equal(p.parse("1 करिंथ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. करिंथ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1करिंथ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (wbq)", () => {
		const samples = [
			"1 करिंथ 1:1",
			"1. करिंथ 1:1",
			"1करिंथ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (wbq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (wbq)", () => {
		assert.equal(p.parse("गलती 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (wbq)", () => {
		const samples = [
			"गलती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (wbq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (wbq)", () => {
		assert.equal(p.parse("1 थेस्स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेस्स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1थेस्स 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (wbq)", () => {
		const samples = [
			"1 थेस्स 1:1",
			"1. थेस्स 1:1",
			"1थेस्स 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (wbq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (wbq)", () => {
		assert.equal(p.parse("2 थेस्स 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थेस्स 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2थेस्स 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (wbq)", () => {
		const samples = [
			"2 थेस्स 1:1",
			"2. थेस्स 1:1",
			"2थेस्स 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (wbq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (wbq)", () => {
		assert.equal(p.parse("1 तीमथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1तीमथी 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (wbq)", () => {
		const samples = [
			"1 तीमथी 1:1",
			"1. तीमथी 1:1",
			"1तीमथी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (wbq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (wbq)", () => {
		assert.equal(p.parse("2 तीमथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2तीमथी 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (wbq)", () => {
		const samples = [
			"2 तीमथी 1:1",
			"2. तीमथी 1:1",
			"2तीमथी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (wbq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (wbq)", () => {
		assert.equal(p.parse("तीत 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (wbq)", () => {
		const samples = [
			"तीत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
