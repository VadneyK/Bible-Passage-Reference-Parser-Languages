import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/apc.js";

describe("Localized book Ps (apc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (apc)", () => {
		assert.equal(p.parse("مقتطفات من الزبور 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("من الزبور. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("من الزبور 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (apc)", () => {
		const samples = [
			"مقتطفات من الزبور 1:1",
			"من الزبور. 1:1",
			"من الزبور 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (apc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (apc)", () => {
		assert.equal(p.parse("قصّة النبي يونس. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("قصّة النبي يونس 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("قصة النبي يونس 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (apc)", () => {
		const samples = [
			"قصّة النبي يونس. 1:1",
			"قصّة النبي يونس 1:1",
			"قصة النبي يونس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
