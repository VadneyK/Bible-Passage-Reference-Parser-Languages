import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gel.js";

describe("Localized book Gen (gel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gel)", () => {
		assert.equal(p.parse("U̱r-Taku̱n 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Taku̱ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gel)", () => {
		const samples = [
			"U̱r-Taku̱n 1:1",
			"Taku̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (gel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gel)", () => {
		assert.equal(p.parse("Hyan-u 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Hyan 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gel)", () => {
		const samples = [
			"Hyan-u 1:1",
			"Hyan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (gel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (gel)", () => {
		assert.equal(p.parse("Esta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (gel)", () => {
		const samples = [
			"Esta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (gel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (gel)", () => {
		assert.equal(p.parse("Yunana 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yuna 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (gel)", () => {
		const samples = [
			"Yunana 1:1",
			"Yuna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gel)", () => {
		assert.equal(p.parse("Matiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mati 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gel)", () => {
		const samples = [
			"Matiyu 1:1",
			"Mati 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gel)", () => {
		assert.equal(p.parse("Pama-u̱ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Pama 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gel)", () => {
		const samples = [
			"Pama-u̱ 1:1",
			"Pama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gel)", () => {
		assert.equal(p.parse("Roma-ne̱ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gel)", () => {
		const samples = [
			"Roma-ne̱ 1:1",
			"Roma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gel)", () => {
		assert.equal(p.parse("Garatiya-ne̱ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gara 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gel)", () => {
		const samples = [
			"Garatiya-ne̱ 1:1",
			"Gara 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gel)", () => {
		assert.equal(p.parse("Afisa-ne̱ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Afisa 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gel)", () => {
		const samples = [
			"Afisa-ne̱ 1:1",
			"Afisa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gel)", () => {
		assert.equal(p.parse("Firipi-ne̱ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Firi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gel)", () => {
		const samples = [
			"Firipi-ne̱ 1:1",
			"Firi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gel)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gel)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gel)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gel)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
