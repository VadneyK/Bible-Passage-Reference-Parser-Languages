import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/vol.js";

describe("Localized book 1John (vol)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (vol)", () => {
		assert.equal(p.parse("1 Yoliánesà 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yol 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (vol)", () => {
		const samples = [
			"1 Yoliánesà 1:1",
			"1 Yol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
