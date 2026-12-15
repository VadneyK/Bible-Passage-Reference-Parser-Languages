import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nnw.js";

describe("Localized book Rev (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nnw)", () => {
		assert.equal(p.parse("Apokalisə 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nnw)", () => {
		const samples = [
			"Apokalisə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nnw)", () => {
		assert.equal(p.parse("Matiə 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nnw)", () => {
		const samples = [
			"Matiə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nnw)", () => {
		assert.equal(p.parse("Marəkə 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nnw)", () => {
		const samples = [
			"Marəkə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nnw)", () => {
		assert.equal(p.parse("Likə 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nnw)", () => {
		const samples = [
			"Likə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nnw)", () => {
		assert.equal(p.parse("1 Zwan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zwan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nnw)", () => {
		const samples = [
			"1 Zwan 1:1",
			"1. Zwan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nnw)", () => {
		assert.equal(p.parse("2 Zwan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zwan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nnw)", () => {
		const samples = [
			"2 Zwan 1:1",
			"2. Zwan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nnw)", () => {
		assert.equal(p.parse("3 Zwan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zwan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nnw)", () => {
		const samples = [
			"3 Zwan 1:1",
			"3. Zwan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nnw)", () => {
		assert.equal(p.parse("Zwan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nnw)", () => {
		const samples = [
			"Zwan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nnw)", () => {
		assert.equal(p.parse("Tʋtʋnan 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nnw)", () => {
		const samples = [
			"Tʋtʋnan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nnw)", () => {
		assert.equal(p.parse("Romə tɩ̀án 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nnw)", () => {
		const samples = [
			"Romə tɩ̀án 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nnw)", () => {
		assert.equal(p.parse("1 Korɛntə tɩ̀án 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korɛntə tɩ̀án 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nnw)", () => {
		const samples = [
			"1 Korɛntə tɩ̀án 1:1",
			"1. Korɛntə tɩ̀án 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nnw)", () => {
		assert.equal(p.parse("2 Korɛntə tɩ̀án 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korɛntə tɩ̀án 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nnw)", () => {
		const samples = [
			"2 Korɛntə tɩ̀án 1:1",
			"2. Korɛntə tɩ̀án 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nnw)", () => {
		assert.equal(p.parse("Kolosə tɩ̀án 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nnw)", () => {
		const samples = [
			"Kolosə tɩ̀án 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nnw)", () => {
		assert.equal(p.parse("Galasi tɩ̀án 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nnw)", () => {
		const samples = [
			"Galasi tɩ̀án 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nnw)", () => {
		assert.equal(p.parse("Efɛzə tɩ̀án 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nnw)", () => {
		const samples = [
			"Efɛzə tɩ̀án 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nnw)", () => {
		assert.equal(p.parse("Filipə tɩ̀án 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nnw)", () => {
		const samples = [
			"Filipə tɩ̀án 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nnw)", () => {
		assert.equal(p.parse("1 Tɛsalonikə tɩ̀án 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsalonikə tɩ̀án 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nnw)", () => {
		const samples = [
			"1 Tɛsalonikə tɩ̀án 1:1",
			"1. Tɛsalonikə tɩ̀án 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nnw)", () => {
		assert.equal(p.parse("2 Tɛsalonikə tɩ̀án 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsalonikə tɩ̀án 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nnw)", () => {
		const samples = [
			"2 Tɛsalonikə tɩ̀án 1:1",
			"2. Tɛsalonikə tɩ̀án 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nnw)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nnw)", () => {
		const samples = [
			"1 Timote 1:1",
			"1. Timote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nnw)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nnw)", () => {
		const samples = [
			"2 Timote 1:1",
			"2. Timote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nnw)", () => {
		assert.equal(p.parse("Titə 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nnw)", () => {
		const samples = [
			"Titə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nnw)", () => {
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nnw)", () => {
		const samples = [
			"Filemon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nnw)", () => {
		assert.equal(p.parse("Ebərə-ba 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nnw)", () => {
		const samples = [
			"Ebərə-ba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nnw)", () => {
		assert.equal(p.parse("Zwakə 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nnw)", () => {
		const samples = [
			"Zwakə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nnw)", () => {
		assert.equal(p.parse("1 Piyɛrə 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piyɛrə 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nnw)", () => {
		const samples = [
			"1 Piyɛrə 1:1",
			"1. Piyɛrə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nnw)", () => {
		assert.equal(p.parse("2 Piyɛrə 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piyɛrə 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nnw)", () => {
		const samples = [
			"2 Piyɛrə 1:1",
			"2. Piyɛrə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nnw)", () => {
		assert.equal(p.parse("Zwidə 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nnw)", () => {
		const samples = [
			"Zwidə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nnw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nnw)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zwan - 3 Zwan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zwan – 3 Zwan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zwan — 3 Zwan").osis(), "1John.1-3John.1");
	});
});
