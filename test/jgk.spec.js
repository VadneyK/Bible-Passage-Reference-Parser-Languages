import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/jgk.js";

describe("Localized book Mark (jgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (jgk)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (jgk)", () => {
		const samples = [
			"Markus 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (jgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (jgk)", () => {
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (jgk)", () => {
		const samples = [
			"Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (jgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (jgk)", () => {
		assert.equal(p.parse("Gaan 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gmy 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (jgk)", () => {
		const samples = [
			"Gaan 1:1",
			"Gmy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (jgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (jgk)", () => {
		assert.equal(p.parse("1 Ɓoɓa Korinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ɓkor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ɓoɓa Korinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ɓkor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (jgk)", () => {
		const samples = [
			"1 Ɓoɓa Korinti 1:1",
			"1 Ɓkor. 1:1",
			"1. Ɓoɓa Korinti 1:1",
			"1. Ɓkor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (jgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (jgk)", () => {
		assert.equal(p.parse("2 Ɓoɓa Korinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ɓkor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ɓoɓa Korinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ɓkor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (jgk)", () => {
		const samples = [
			"2 Ɓoɓa Korinti 1:1",
			"2 Ɓkor. 1:1",
			"2. Ɓoɓa Korinti 1:1",
			"2. Ɓkor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (jgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (jgk)", () => {
		assert.equal(p.parse("Ɓoɓa Galatiya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (jgk)", () => {
		const samples = [
			"Ɓoɓa Galatiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (jgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (jgk)", () => {
		assert.equal(p.parse("1 Timotawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (jgk)", () => {
		const samples = [
			"1 Timotawus 1:1",
			"1 Ti 1:1",
			"1. Timotawus 1:1",
			"1. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (jgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (jgk)", () => {
		assert.equal(p.parse("2 Timotawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (jgk)", () => {
		const samples = [
			"2 Timotawus 1:1",
			"2 Ti 1:1",
			"2. Timotawus 1:1",
			"2. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (jgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (jgk)", () => {
		assert.equal(p.parse("Yakubu 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (jgk)", () => {
		const samples = [
			"Yakubu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
