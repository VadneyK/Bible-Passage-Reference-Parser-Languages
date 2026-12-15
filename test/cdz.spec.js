import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/cdz.js";

describe("Localized book Mark (cdz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (cdz)", () => {
		assert.equal(p.parse("মার্ক 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (cdz)", () => {
		const samples = [
			"মার্ক 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (cdz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (cdz)", () => {
		assert.equal(p.parse("লুক 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (cdz)", () => {
		const samples = [
			"লুক 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (cdz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (cdz)", () => {
		assert.equal(p.parse("কুলিজকুরাআ কামি 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("কুলিচ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (cdz)", () => {
		const samples = [
			"কুলিজকুরাআ কামি 1:1",
			"কুলিচ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (cdz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (cdz)", () => {
		assert.equal(p.parse("1 করিন্থীয় 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. করিন্থীয় 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1করি 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (cdz)", () => {
		const samples = [
			"1 করিন্থীয় 1:1",
			"1. করিন্থীয় 1:1",
			"1করি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (cdz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (cdz)", () => {
		assert.equal(p.parse("গালাতীয় 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("গালা 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (cdz)", () => {
		const samples = [
			"গালাতীয় 1:1",
			"গালা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (cdz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (cdz)", () => {
		assert.equal(p.parse("1 থিষলনীকীয় 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. থিষলনীকীয় 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1থিষ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (cdz)", () => {
		const samples = [
			"1 থিষলনীকীয় 1:1",
			"1. থিষলনীকীয় 1:1",
			"1থিষ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (cdz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (cdz)", () => {
		assert.equal(p.parse("2 থিষলনীকীয় 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. থিষলনীকীয় 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2থিষ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (cdz)", () => {
		const samples = [
			"2 থিষলনীকীয় 1:1",
			"2. থিষলনীকীয় 1:1",
			"2থিষ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (cdz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (cdz)", () => {
		assert.equal(p.parse("1 তীমথিয় 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. তীমথিয় 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1তীম 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (cdz)", () => {
		const samples = [
			"1 তীমথিয় 1:1",
			"1. তীমথিয় 1:1",
			"1তীম 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (cdz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (cdz)", () => {
		assert.equal(p.parse("2 তীমথিয় 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. তীমথিয় 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2তীমথিয় 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (cdz)", () => {
		const samples = [
			"2 তীমথিয় 1:1",
			"2. তীমথিয় 1:1",
			"2তীমথিয় 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (cdz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (cdz)", () => {
		assert.equal(p.parse("তীত। 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("তীত 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (cdz)", () => {
		const samples = [
			"তীত। 1:1",
			"তীত 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
