import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/yrb.js";

describe("Localized book Rev (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (yrb)", () => {
		assert.equal(p.parse("Jonibai We Ma Boroyari Sina 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (yrb)", () => {
		const samples = [
			"Jonibai We Ma Boroyari Sina 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (yrb)", () => {
		assert.equal(p.parse("Matiunu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (yrb)", () => {
		const samples = [
			"Matiunu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (yrb)", () => {
		assert.equal(p.parse("Makanu 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (yrb)", () => {
		const samples = [
			"Makanu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (yrb)", () => {
		assert.equal(p.parse("Rukanu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (yrb)", () => {
		const samples = [
			"Rukanu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (yrb)", () => {
		assert.equal(p.parse("1 Joninu 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joninu 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (yrb)", () => {
		const samples = [
			"1 Joninu 1:1",
			"1. Joninu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (yrb)", () => {
		assert.equal(p.parse("2 Joninu 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joninu 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (yrb)", () => {
		const samples = [
			"2 Joninu 1:1",
			"2. Joninu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (yrb)", () => {
		assert.equal(p.parse("3 Joninu 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joninu 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (yrb)", () => {
		const samples = [
			"3 Joninu 1:1",
			"3. Joninu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (yrb)", () => {
		assert.equal(p.parse("Joninu 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (yrb)", () => {
		const samples = [
			"Joninu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (yrb)", () => {
		assert.equal(p.parse("Afosoro 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (yrb)", () => {
		const samples = [
			"Afosoro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (yrb)", () => {
		assert.equal(p.parse("Romani 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (yrb)", () => {
		const samples = [
			"Romani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (yrb)", () => {
		assert.equal(p.parse("1 Korinita 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinita 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (yrb)", () => {
		const samples = [
			"1 Korinita 1:1",
			"1. Korinita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (yrb)", () => {
		assert.equal(p.parse("2 Korinita 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinita 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (yrb)", () => {
		const samples = [
			"2 Korinita 1:1",
			"2. Korinita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (yrb)", () => {
		assert.equal(p.parse("Korose 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (yrb)", () => {
		const samples = [
			"Korose 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (yrb)", () => {
		assert.equal(p.parse("Gareisia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (yrb)", () => {
		const samples = [
			"Gareisia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (yrb)", () => {
		assert.equal(p.parse("Efesa 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (yrb)", () => {
		const samples = [
			"Efesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (yrb)", () => {
		assert.equal(p.parse("Firifai 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (yrb)", () => {
		const samples = [
			"Firifai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (yrb)", () => {
		assert.equal(p.parse("1 Tesoronaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesoronaika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (yrb)", () => {
		const samples = [
			"1 Tesoronaika 1:1",
			"1. Tesoronaika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (yrb)", () => {
		assert.equal(p.parse("2 Tesaronaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaronaika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (yrb)", () => {
		const samples = [
			"2 Tesaronaika 1:1",
			"2. Tesaronaika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (yrb)", () => {
		assert.equal(p.parse("1 Timotibai 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotibai 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (yrb)", () => {
		const samples = [
			"1 Timotibai 1:1",
			"1. Timotibai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (yrb)", () => {
		assert.equal(p.parse("2 Timotibai 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotibai 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (yrb)", () => {
		const samples = [
			"2 Timotibai 1:1",
			"2. Timotibai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (yrb)", () => {
		assert.equal(p.parse("Taitasibai 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (yrb)", () => {
		const samples = [
			"Taitasibai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (yrb)", () => {
		assert.equal(p.parse("Fairimonibai 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (yrb)", () => {
		const samples = [
			"Fairimonibai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (yrb)", () => {
		assert.equal(p.parse("Iburu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (yrb)", () => {
		const samples = [
			"Iburu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (yrb)", () => {
		assert.equal(p.parse("Jeimisinu 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (yrb)", () => {
		const samples = [
			"Jeimisinu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (yrb)", () => {
		assert.equal(p.parse("1 Fitanu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Fitanu 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (yrb)", () => {
		const samples = [
			"1 Fitanu 1:1",
			"1. Fitanu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (yrb)", () => {
		assert.equal(p.parse("2 Fitanu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Fitanu 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (yrb)", () => {
		const samples = [
			"2 Fitanu 1:1",
			"2. Fitanu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (yrb)", () => {
		assert.equal(p.parse("Judenu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (yrb)", () => {
		const samples = [
			"Judenu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (yrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (yrb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Joninu - 3 Joninu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Joninu – 3 Joninu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Joninu — 3 Joninu").osis(), "1John.1-3John.1");
	});
});
