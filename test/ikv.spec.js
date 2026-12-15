import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ikv.js";

describe("Localized book Mark (ikv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ikv)", () => {
		assert.equal(p.parse("Ẹmarkus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Ẹmar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ikv)", () => {
		const samples = [
			"Ẹmarkus 1:1",
			"Ẹmar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ikv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ikv)", () => {
		assert.equal(p.parse("Iluka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("iLuk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ikv)", () => {
		const samples = [
			"Iluka 1:1",
			"iLuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
