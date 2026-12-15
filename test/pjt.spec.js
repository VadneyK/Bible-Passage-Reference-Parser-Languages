import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/pjt.js";

describe("Localized book Gen (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (pjt)", () => {
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (pjt)", () => {
		const samples = [
			"Genesis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (pjt)", () => {
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (pjt)", () => {
		const samples = [
			"Exodus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (pjt)", () => {
		assert.equal(p.parse("Revelation 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (pjt)", () => {
		const samples = [
			"Revelation 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (pjt)", () => {
		assert.equal(p.parse("Ruthaku 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (pjt)", () => {
		const samples = [
			"Ruthaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (pjt)", () => {
		assert.equal(p.parse("Aitjayaku 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (pjt)", () => {
		const samples = [
			"Aitjayaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (pjt)", () => {
		assert.equal(p.parse("1 Samuelku 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelku 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (pjt)", () => {
		const samples = [
			"1 Samuelku 1:1",
			"1. Samuelku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (pjt)", () => {
		assert.equal(p.parse("Niyamayaku 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (pjt)", () => {
		const samples = [
			"Niyamayaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (pjt)", () => {
		assert.equal(p.parse("Esther-ku 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (pjt)", () => {
		const samples = [
			"Esther-ku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (pjt)", () => {
		assert.equal(p.parse("Psalm 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (pjt)", () => {
		const samples = [
			"Psalm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (pjt)", () => {
		assert.equal(p.parse("Proverbs 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (pjt)", () => {
		const samples = [
			"Proverbs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (pjt)", () => {
		assert.equal(p.parse("Itjikilku 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (pjt)", () => {
		const samples = [
			"Itjikilku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (pjt)", () => {
		assert.equal(p.parse("Danielku 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (pjt)", () => {
		const samples = [
			"Danielku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (pjt)", () => {
		assert.equal(p.parse("Tjawilku 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (pjt)", () => {
		const samples = [
			"Tjawilku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (pjt)", () => {
		assert.equal(p.parse("Aimatjaku 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (pjt)", () => {
		const samples = [
			"Aimatjaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (pjt)", () => {
		assert.equal(p.parse("Jonah-ku 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (pjt)", () => {
		const samples = [
			"Jonah-ku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (pjt)", () => {
		assert.equal(p.parse("Maikaku 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (pjt)", () => {
		const samples = [
			"Maikaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (pjt)", () => {
		assert.equal(p.parse("Akaiku 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (pjt)", () => {
		const samples = [
			"Akaiku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (pjt)", () => {
		assert.equal(p.parse("Malakaiku 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (pjt)", () => {
		const samples = [
			"Malakaiku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (pjt)", () => {
		assert.equal(p.parse("Matthew-ku 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (pjt)", () => {
		const samples = [
			"Matthew-ku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (pjt)", () => {
		assert.equal(p.parse("Markaku 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (pjt)", () => {
		const samples = [
			"Markaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (pjt)", () => {
		assert.equal(p.parse("Luke-aku 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (pjt)", () => {
		const samples = [
			"Luke-aku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (pjt)", () => {
		assert.equal(p.parse("1 Johnku 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johnku 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (pjt)", () => {
		const samples = [
			"1 Johnku 1:1",
			"1. Johnku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (pjt)", () => {
		assert.equal(p.parse("2 Johnku 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johnku 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (pjt)", () => {
		const samples = [
			"2 Johnku 1:1",
			"2. Johnku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (pjt)", () => {
		assert.equal(p.parse("3 Johnku 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johnku 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (pjt)", () => {
		const samples = [
			"3 Johnku 1:1",
			"3. Johnku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (pjt)", () => {
		assert.equal(p.parse("Johnku 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (pjt)", () => {
		const samples = [
			"Johnku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (pjt)", () => {
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (pjt)", () => {
		const samples = [
			"Acts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (pjt)", () => {
		assert.equal(p.parse("Rome-aku 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (pjt)", () => {
		const samples = [
			"Rome-aku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (pjt)", () => {
		assert.equal(p.parse("1 Kaṟintjaku 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kaṟintjaku 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (pjt)", () => {
		const samples = [
			"1 Kaṟintjaku 1:1",
			"1. Kaṟintjaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (pjt)", () => {
		assert.equal(p.parse("2 Kaṟintjaku 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kaṟintjaku 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (pjt)", () => {
		const samples = [
			"2 Kaṟintjaku 1:1",
			"2. Kaṟintjaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (pjt)", () => {
		assert.equal(p.parse("Kalatjiku 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (pjt)", () => {
		const samples = [
			"Kalatjiku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (pjt)", () => {
		assert.equal(p.parse("Kalaitjiyaku 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (pjt)", () => {
		const samples = [
			"Kalaitjiyaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (pjt)", () => {
		assert.equal(p.parse("Ipitjaku 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (pjt)", () => {
		const samples = [
			"Ipitjaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (pjt)", () => {
		assert.equal(p.parse("Pilipaiku 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (pjt)", () => {
		const samples = [
			"Pilipaiku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (pjt)", () => {
		assert.equal(p.parse("1 Tjitja-lanikaku 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tjitja-lanikaku 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (pjt)", () => {
		const samples = [
			"1 Tjitja-lanikaku 1:1",
			"1. Tjitja-lanikaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (pjt)", () => {
		assert.equal(p.parse("2 Tjitja-lanikaku 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tjitja-lanikaku 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (pjt)", () => {
		const samples = [
			"2 Tjitja-lanikaku 1:1",
			"2. Tjitja-lanikaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (pjt)", () => {
		assert.equal(p.parse("1 Timitjiku 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timitjiku 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (pjt)", () => {
		const samples = [
			"1 Timitjiku 1:1",
			"1. Timitjiku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (pjt)", () => {
		assert.equal(p.parse("2 Timitjiku 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timitjiku 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (pjt)", () => {
		const samples = [
			"2 Timitjiku 1:1",
			"2. Timitjiku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (pjt)", () => {
		assert.equal(p.parse("Tayitatjaku 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (pjt)", () => {
		const samples = [
			"Tayitatjaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (pjt)", () => {
		assert.equal(p.parse("Paalimanku 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (pjt)", () => {
		const samples = [
			"Paalimanku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (pjt)", () => {
		assert.equal(p.parse("Iipuṟuku 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (pjt)", () => {
		const samples = [
			"Iipuṟuku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (pjt)", () => {
		assert.equal(p.parse("Jamesaku 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (pjt)", () => {
		const samples = [
			"Jamesaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (pjt)", () => {
		assert.equal(p.parse("1 Peterku 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peterku 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (pjt)", () => {
		const samples = [
			"1 Peterku 1:1",
			"1. Peterku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (pjt)", () => {
		assert.equal(p.parse("2 Peterku 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peterku 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (pjt)", () => {
		const samples = [
			"2 Peterku 1:1",
			"2. Peterku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (pjt)", () => {
		assert.equal(p.parse("Jude-aku 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (pjt)", () => {
		const samples = [
			"Jude-aku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (pjt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (pjt)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johnku - 3 Johnku").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johnku – 3 Johnku").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johnku — 3 Johnku").osis(), "1John.1-3John.1");
	});
});
