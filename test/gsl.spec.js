import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gsl.js";

describe("Localized book Gen (gsl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gsl)", () => {
		assert.equal(p.parse("Fúcihum 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Fúci 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gsl)", () => {
		const samples = [
			"Fúcihum 1:1",
			"Fúci 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (gsl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gsl)", () => {
		assert.equal(p.parse("Rúut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gsl)", () => {
		const samples = [
			"Rúut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gsl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gsl)", () => {
		assert.equal(p.parse("Maruk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gsl)", () => {
		const samples = [
			"Maruk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
