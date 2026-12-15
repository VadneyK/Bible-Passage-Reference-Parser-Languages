import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dry.js";

describe("Localized book Mark (dry)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dry)", () => {
		assert.equal(p.parse("मर्‌कुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्‌कु 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dry)", () => {
		const samples = [
			"मर्‌कुस 1:1",
			"मर्‌कु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dry)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dry)", () => {
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लुक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dry)", () => {
		const samples = [
			"लुका 1:1",
			"लुक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dry)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dry)", () => {
		assert.equal(p.parse("प्रेरित 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रे 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dry)", () => {
		const samples = [
			"प्रेरित 1:1",
			"प्रे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dry)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dry)", () => {
		assert.equal(p.parse("१ थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dry)", () => {
		const samples = [
			"१ थेस 1:1",
			"१. थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dry)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dry)", () => {
		assert.equal(p.parse("२ थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dry)", () => {
		const samples = [
			"२ थेस 1:1",
			"२. थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dry)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dry)", () => {
		assert.equal(p.parse("१ तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमो 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dry)", () => {
		const samples = [
			"१ तिमो 1:1",
			"१. तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dry)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dry)", () => {
		assert.equal(p.parse("२ तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमो 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dry)", () => {
		const samples = [
			"२ तिमो 1:1",
			"२. तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dry)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dry)", () => {
		assert.equal(p.parse("तित 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dry)", () => {
		const samples = [
			"तित 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
