import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sms.js";

describe("Localized book Matt (sms)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sms)", () => {
		assert.equal(p.parse("Матъвеестъ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матъ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sms)", () => {
		const samples = [
			"Матъвеестъ 1:1",
			"Матъ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sms)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sms)", () => {
		assert.equal(p.parse("Evvan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sms)", () => {
		const samples = [
			"Evvan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
