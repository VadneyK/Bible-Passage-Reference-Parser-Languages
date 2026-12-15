import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lth.js";

describe("Localized book Gen (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lth)", () => {
		assert.equal(p.parse("Acaki 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Acak 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lth)", () => {
		const samples = [
			"Acaki 1:1",
			"Acak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lth)", () => {
		assert.equal(p.parse("Nwönö Cïk 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Nwö 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lth)", () => {
		const samples = [
			"Nwönö Cïk 1:1",
			"Nwö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lth)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lth)", () => {
		const samples = [
			"Matayo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lth)", () => {
		assert.equal(p.parse("Marako 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lth)", () => {
		const samples = [
			"Marako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lth)", () => {
		assert.equal(p.parse("Tic k'Ëkwëna 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lth)", () => {
		const samples = [
			"Tic k'Ëkwëna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lth)", () => {
		assert.equal(p.parse("1 Jö Korinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Jö Korinti 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lth)", () => {
		const samples = [
			"1 Jö Korinti 1:1",
			"1. Jö Korinti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lth)", () => {
		assert.equal(p.parse("2 Jö Korinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Jö Korinti 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lth)", () => {
		const samples = [
			"2 Jö Korinti 1:1",
			"2. Jö Korinti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lth)", () => {
		assert.equal(p.parse("Jö Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Jö Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lth)", () => {
		const samples = [
			"Jö Galatia 1:1",
			"Jö Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lth)", () => {
		assert.equal(p.parse("Jö Epeco 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Jö Epe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lth)", () => {
		const samples = [
			"Jö Epeco 1:1",
			"Jö Epe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lth)", () => {
		assert.equal(p.parse("1 Jö Tecalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Jö Tec 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Jö Tecalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Jö Tec 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lth)", () => {
		const samples = [
			"1 Jö Tecalonika 1:1",
			"1 Jö Tec 1:1",
			"1. Jö Tecalonika 1:1",
			"1. Jö Tec 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lth)", () => {
		assert.equal(p.parse("2 Jö Tecalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Jö Tec 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Jö Tecalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Jö Tec 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lth)", () => {
		const samples = [
			"2 Jö Tecalonika 1:1",
			"2 Jö Tec 1:1",
			"2. Jö Tecalonika 1:1",
			"2. Jö Tec 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lth)", () => {
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lth)", () => {
		const samples = [
			"1 Timoteo 1:1",
			"1 Tim 1:1",
			"1. Timoteo 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lth)", () => {
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lth)", () => {
		const samples = [
			"2 Timoteo 1:1",
			"2 Tim 1:1",
			"2. Timoteo 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lth)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lth)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lth)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
