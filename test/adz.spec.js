import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/adz.js";

describe("Localized book Gen (adz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (adz)", () => {
		assert.equal(p.parse("Miamun 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mia 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (adz)", () => {
		const samples = [
			"Miamun 1:1",
			"Mia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
