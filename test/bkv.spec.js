import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bkv.js";

describe("Localized book Gen (bkv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bkv)", () => {
		assert.equal(p.parse("Okpi-iku 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Okpi 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bkv)", () => {
		const samples = [
			"Okpi-iku 1:1",
			"Okpi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bkv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bkv)", () => {
		assert.equal(p.parse("Ukwo Atangani 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ukwo 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bkv)", () => {
		const samples = [
			"Ukwo Atangani 1:1",
			"Ukwo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bkv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bkv)", () => {
		assert.equal(p.parse("Ukum Ashangani 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ukum 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bkv)", () => {
		const samples = [
			"Ukum Ashangani 1:1",
			"Ukum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bkv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bkv)", () => {
		assert.equal(p.parse("Eni Abuoni 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Eni 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bkv)", () => {
		const samples = [
			"Eni Abuoni 1:1",
			"Eni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bkv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bkv)", () => {
		assert.equal(p.parse("Unaa Awereni 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Unaa 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bkv)", () => {
		const samples = [
			"Unaa Awereni 1:1",
			"Unaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bkv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bkv)", () => {
		assert.equal(p.parse("Iruth 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bkv)", () => {
		const samples = [
			"Iruth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bkv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bkv)", () => {
		assert.equal(p.parse("Esther (Hebrew) 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bkv)", () => {
		const samples = [
			"Esther (Hebrew) 1:1",
			"Esther 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bkv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bkv)", () => {
		assert.equal(p.parse("Ecclesiastes 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bkv)", () => {
		const samples = [
			"Ecclesiastes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bkv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bkv)", () => {
		assert.equal(p.parse("Daniel (Hebrew) 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bkv)", () => {
		const samples = [
			"Daniel (Hebrew) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
