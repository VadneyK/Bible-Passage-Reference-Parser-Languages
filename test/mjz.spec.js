import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mjz.js";

describe("Localized book Mark (mjz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mjz)", () => {
		assert.equal(p.parse("मर्‌कुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्‌क 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mjz)", () => {
		const samples = [
			"मर्‌कुस 1:1",
			"मर्‌क 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mjz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mjz)", () => {
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लुक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mjz)", () => {
		const samples = [
			"लुका 1:1",
			"लुक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mjz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mjz)", () => {
		assert.equal(p.parse("पेरित 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("पे 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mjz)", () => {
		const samples = [
			"पेरित 1:1",
			"पे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mjz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mjz)", () => {
		assert.equal(p.parse("१ थेसलोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेसलोनिकि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१थेस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mjz)", () => {
		const samples = [
			"१ थेसलोनिकि 1:1",
			"१. थेसलोनिकि 1:1",
			"१थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mjz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mjz)", () => {
		assert.equal(p.parse("२ थेसलोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेसलोनिकि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२थेस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mjz)", () => {
		const samples = [
			"२ थेसलोनिकि 1:1",
			"२. थेसलोनिकि 1:1",
			"२थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mjz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mjz)", () => {
		assert.equal(p.parse("१ तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमोथि 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ति 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mjz)", () => {
		const samples = [
			"१ तिमोथि 1:1",
			"१. तिमोथि 1:1",
			"१ति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mjz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mjz)", () => {
		assert.equal(p.parse("२ तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमोथि 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ति 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mjz)", () => {
		const samples = [
			"२ तिमोथि 1:1",
			"२. तिमोथि 1:1",
			"२ति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mjz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mjz)", () => {
		assert.equal(p.parse("तितस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तित 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mjz)", () => {
		const samples = [
			"तितस 1:1",
			"तित 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
