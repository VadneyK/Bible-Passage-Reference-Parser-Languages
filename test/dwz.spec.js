import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dwz.js";

describe("Localized book Mark (dwz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dwz)", () => {
		assert.equal(p.parse("मर्कुस 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dwz)", () => {
		const samples = [
			"मर्कुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dwz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dwz)", () => {
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dwz)", () => {
		const samples = [
			"लुका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dwz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dwz)", () => {
		assert.equal(p.parse("प्रेरित 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dwz)", () => {
		const samples = [
			"प्रेरित 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dwz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dwz)", () => {
		assert.equal(p.parse("१ थेसलोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेसलोनिकि 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dwz)", () => {
		const samples = [
			"१ थेसलोनिकि 1:1",
			"१. थेसलोनिकि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dwz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dwz)", () => {
		assert.equal(p.parse("२ थेसलोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेसलोनिकि 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dwz)", () => {
		const samples = [
			"२ थेसलोनिकि 1:1",
			"२. थेसलोनिकि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dwz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dwz)", () => {
		assert.equal(p.parse("१ तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमोथि 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dwz)", () => {
		const samples = [
			"१ तिमोथि 1:1",
			"१. तिमोथि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dwz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dwz)", () => {
		assert.equal(p.parse("२ तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमोथि 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dwz)", () => {
		const samples = [
			"२ तिमोथि 1:1",
			"२. तिमोथि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dwz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dwz)", () => {
		assert.equal(p.parse("तितस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dwz)", () => {
		const samples = [
			"तितस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
