import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/afb.js";

describe("Localized book Matt (afb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (afb)", () => {
		assert.equal(p.parse("الإنجيل زي ما كتبه مَتَّى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("مَتَّى 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (afb)", () => {
		const samples = [
			"الإنجيل زي ما كتبه مَتَّى 1:1",
			"مَتَّى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (afb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (afb)", () => {
		assert.equal(p.parse("إنجيل مرقس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرقس 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (afb)", () => {
		const samples = [
			"إنجيل مرقس 1:1",
			"مرقس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (afb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (afb)", () => {
		assert.equal(p.parse("أعمال 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("أع 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (afb)", () => {
		const samples = [
			"أعمال 1:1",
			"أع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
