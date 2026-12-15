import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/diq.js";

describe("Localized book Ps (diq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (diq)", () => {
		assert.equal(p.parse("Mezmûrî 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Mez. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (diq)", () => {
		const samples = [
			"Mezmûrî 1:1",
			"Mez. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (diq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (diq)", () => {
		assert.equal(p.parse("Lûq. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lûqa 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (diq)", () => {
		const samples = [
			"Lûq. 1:1",
			"Lûqa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
