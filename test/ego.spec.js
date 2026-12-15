import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ego.js";

describe("Localized book Rev (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ego)", () => {
		assert.equal(p.parse("Otsotsa 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ego)", () => {
		const samples = [
			"Otsotsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ego)", () => {
		assert.equal(p.parse("aMatiyu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ego)", () => {
		const samples = [
			"aMatiyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ego)", () => {
		assert.equal(p.parse("Amarku 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ego)", () => {
		const samples = [
			"Amarku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ego)", () => {
		assert.equal(p.parse("Oluka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ego)", () => {
		const samples = [
			"Oluka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ego)", () => {
		assert.equal(p.parse("1 Eyohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Eyohana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ego)", () => {
		const samples = [
			"1 Eyohana 1:1",
			"1. Eyohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ego)", () => {
		assert.equal(p.parse("2 Eyohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Eyohana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ego)", () => {
		const samples = [
			"2 Eyohana 1:1",
			"2. Eyohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ego)", () => {
		assert.equal(p.parse("3 Eyohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Eyohana 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ego)", () => {
		const samples = [
			"3 Eyohana 1:1",
			"3. Eyohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ego)", () => {
		assert.equal(p.parse("Eyohana 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ego)", () => {
		const samples = [
			"Eyohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ego)", () => {
		assert.equal(p.parse("Otum 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ego)", () => {
		const samples = [
			"Otum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ego)", () => {
		assert.equal(p.parse("MoaOroma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ego)", () => {
		const samples = [
			"MoaOroma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ego)", () => {
		assert.equal(p.parse("1 MoaOkorinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. MoaOkorinti 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ego)", () => {
		const samples = [
			"1 MoaOkorinti 1:1",
			"1. MoaOkorinti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ego)", () => {
		assert.equal(p.parse("2 MoaOkorinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. MoaOkorinti 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ego)", () => {
		const samples = [
			"2 MoaOkorinti 1:1",
			"2. MoaOkorinti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ego)", () => {
		assert.equal(p.parse("MoaOkolosi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ego)", () => {
		const samples = [
			"MoaOkolosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ego)", () => {
		assert.equal(p.parse("MoaEgalasiya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ego)", () => {
		const samples = [
			"MoaEgalasiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ego)", () => {
		assert.equal(p.parse("MoAfisu 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ego)", () => {
		const samples = [
			"MoAfisu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ego)", () => {
		assert.equal(p.parse("MoaEfilibi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ego)", () => {
		const samples = [
			"MoaEfilibi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ego)", () => {
		assert.equal(p.parse("1 MoaEtasolonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. MoaEtasolonika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ego)", () => {
		const samples = [
			"1 MoaEtasolonika 1:1",
			"1. MoaEtasolonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ego)", () => {
		assert.equal(p.parse("2 MoaEtasolonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. MoaEtasolonika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ego)", () => {
		const samples = [
			"2 MoaEtasolonika 1:1",
			"2. MoaEtasolonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ego)", () => {
		assert.equal(p.parse("1 Etimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Etimoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ego)", () => {
		const samples = [
			"1 Etimoti 1:1",
			"1. Etimoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ego)", () => {
		assert.equal(p.parse("2 Etimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Etimoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ego)", () => {
		const samples = [
			"2 Etimoti 1:1",
			"2. Etimoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ego)", () => {
		assert.equal(p.parse("Etitu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ego)", () => {
		const samples = [
			"Etitu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ego)", () => {
		assert.equal(p.parse("Efilimo 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ego)", () => {
		const samples = [
			"Efilimo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ego)", () => {
		assert.equal(p.parse("MoaIbrani 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ego)", () => {
		const samples = [
			"MoaIbrani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ego)", () => {
		assert.equal(p.parse("Eyakubu 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ego)", () => {
		const samples = [
			"Eyakubu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ego)", () => {
		assert.equal(p.parse("1 Ebitru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Ebitru 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ego)", () => {
		const samples = [
			"1 Ebitru 1:1",
			"1. Ebitru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ego)", () => {
		assert.equal(p.parse("2 Ebitru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Ebitru 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ego)", () => {
		const samples = [
			"2 Ebitru 1:1",
			"2. Ebitru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ego)", () => {
		assert.equal(p.parse("Eyahuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ego)", () => {
		const samples = [
			"Eyahuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ego)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ego)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Eyohana - 3 Eyohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Eyohana – 3 Eyohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Eyohana — 3 Eyohana").osis(), "1John.1-3John.1");
	});
});
