import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mic.js";

describe("Localized book Rev (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mic)", () => {
		assert.equal(p.parse("Ugtejgewe'l 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mic)", () => {
		const samples = [
			"Ugtejgewe'l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mic)", () => {
		assert.equal(p.parse("Matiw 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mic)", () => {
		const samples = [
			"Matiw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mic)", () => {
		assert.equal(p.parse("Malg 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mic)", () => {
		const samples = [
			"Malg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mic)", () => {
		assert.equal(p.parse("Lu'g 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mic)", () => {
		const samples = [
			"Lu'g 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mic)", () => {
		assert.equal(p.parse("1 Sa'n 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Sa'n 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mic)", () => {
		const samples = [
			"1 Sa'n 1:1",
			"1. Sa'n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mic)", () => {
		assert.equal(p.parse("2 Sa'n 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Sa'n 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mic)", () => {
		const samples = [
			"2 Sa'n 1:1",
			"2. Sa'n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mic)", () => {
		assert.equal(p.parse("3 Sa'n 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Sa'n 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mic)", () => {
		const samples = [
			"3 Sa'n 1:1",
			"3. Sa'n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mic)", () => {
		assert.equal(p.parse("Sa'n 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mic)", () => {
		const samples = [
			"Sa'n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mic)", () => {
		assert.equal(p.parse("Paqalaiwaqann 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mic)", () => {
		const samples = [
			"Paqalaiwaqann 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mic)", () => {
		assert.equal(p.parse("Lo'mewaq 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mic)", () => {
		const samples = [
			"Lo'mewaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mic)", () => {
		assert.equal(p.parse("1 Golintewaq 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Golintewaq 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mic)", () => {
		const samples = [
			"1 Golintewaq 1:1",
			"1. Golintewaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mic)", () => {
		assert.equal(p.parse("2 Golintewaq 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Golintewaq 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mic)", () => {
		const samples = [
			"2 Golintewaq 1:1",
			"2. Golintewaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mic)", () => {
		assert.equal(p.parse("Golosiewaq 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mic)", () => {
		const samples = [
			"Golosiewaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mic)", () => {
		assert.equal(p.parse("Galetiaewaq 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mic)", () => {
		const samples = [
			"Galetiaewaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mic)", () => {
		assert.equal(p.parse("Epesusewaq 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mic)", () => {
		const samples = [
			"Epesusewaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mic)", () => {
		assert.equal(p.parse("Pilippiewaq 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mic)", () => {
		const samples = [
			"Pilippiewaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mic)", () => {
		assert.equal(p.parse("1 Tessaloniaewaq 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessaloniaewaq 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mic)", () => {
		const samples = [
			"1 Tessaloniaewaq 1:1",
			"1. Tessaloniaewaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mic)", () => {
		assert.equal(p.parse("2 Tessaloniaewaq 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessaloniaewaq 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mic)", () => {
		const samples = [
			"2 Tessaloniaewaq 1:1",
			"2. Tessaloniaewaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mic)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mic)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mic)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mic)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mic)", () => {
		assert.equal(p.parse("Taitus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mic)", () => {
		const samples = [
			"Taitus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mic)", () => {
		assert.equal(p.parse("Piliman 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mic)", () => {
		const samples = [
			"Piliman 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mic)", () => {
		assert.equal(p.parse("Gisi Mgnaji Mimajuinu'g 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mic)", () => {
		const samples = [
			"Gisi Mgnaji Mimajuinu'g 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mic)", () => {
		assert.equal(p.parse("Ji'mej 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mic)", () => {
		const samples = [
			"Ji'mej 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mic)", () => {
		assert.equal(p.parse("1 Pie'l 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pie'l 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mic)", () => {
		const samples = [
			"1 Pie'l 1:1",
			"1. Pie'l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mic)", () => {
		assert.equal(p.parse("2 Pie'l 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pie'l 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mic)", () => {
		const samples = [
			"2 Pie'l 1:1",
			"2. Pie'l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mic)", () => {
		assert.equal(p.parse("Ju't 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mic)", () => {
		const samples = [
			"Ju't 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mic)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mic)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Sa'n - 3 Sa'n").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Sa'n – 3 Sa'n").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Sa'n — 3 Sa'n").osis(), "1John.1-3John.1");
	});
});
