import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/phr.js";

describe("Localized book Gen (phr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (phr)", () => {
		assert.equal(p.parse("توریت شریف: پَیدایش 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("پَیدایش 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (phr)", () => {
		const samples = [
			"توریت شریف: پَیدایش 1:1",
			"پَیدایش 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (phr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (phr)", () => {
		assert.equal(p.parse("یُونس 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (phr)", () => {
		const samples = [
			"یُونس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (phr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (phr)", () => {
		assert.equal(p.parse("اِنجِیل شریف 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لُوقا 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (phr)", () => {
		const samples = [
			"اِنجِیل شریف 1:1",
			"لُوقا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
