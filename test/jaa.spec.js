import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/jaa.js";

describe("Localized book Gen (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (jaa)", () => {
		assert.equal(p.parse("Senisi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Sen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (jaa)", () => {
		const samples = [
			"Senisi 1:1",
			"Sen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (jaa)", () => {
		assert.equal(p.parse("Yeso Kirisito ene‑bona 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Teoso ka Yama Namo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Yk 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Yn 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (jaa)", () => {
		const samples = [
			"Yeso Kirisito ene‑bona 1:1",
			"Teoso ka Yama Namo 1:1",
			"Yk 1:1",
			"Yn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (jaa)", () => {
		assert.equal(p.parse("Tanieo 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Tan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (jaa)", () => {
		const samples = [
			"Tanieo 1:1",
			"Tan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (jaa)", () => {
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (jaa)", () => {
		const samples = [
			"Mateo 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (jaa)", () => {
		assert.equal(p.parse("Maroko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (jaa)", () => {
		const samples = [
			"Maroko 1:1",
			"Mako 1:1",
			"Mak 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (jaa)", () => {
		assert.equal(p.parse("Roka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Rok 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Rk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (jaa)", () => {
		const samples = [
			"Roka 1:1",
			"Rok 1:1",
			"Rk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (jaa)", () => {
		assert.equal(p.parse("Yowaho daidi 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yw 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yowao 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yo 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yowao 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yo 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (jaa)", () => {
		const samples = [
			"Yowaho daidi 1:1",
			"1Yw 1:1",
			"1 Yowao 1:1",
			"1 Yo 1:1",
			"1. Yowao 1:1",
			"1. Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (jaa)", () => {
		assert.equal(p.parse("Yowaho yoto‑ke 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yw 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yowao 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yo 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yowao 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yo 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (jaa)", () => {
		const samples = [
			"Yowaho yoto‑ke 1:1",
			"2Yw 1:1",
			"2 Yowao 1:1",
			"2 Yo 1:1",
			"2. Yowao 1:1",
			"2. Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (jaa)", () => {
		assert.equal(p.parse("Yowaho faina 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yowao 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yo 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yw 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (jaa)", () => {
		const samples = [
			"Yowaho faina 1:1",
			"3 Yowao 1:1",
			"3 Yo 1:1",
			"3Yw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (jaa)", () => {
		assert.equal(p.parse("Yowaho 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yowao 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yow 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yw 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (jaa)", () => {
		const samples = [
			"Yowaho 1:1",
			"Yowao 1:1",
			"Yow 1:1",
			"Yw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (jaa)", () => {
		assert.equal(p.parse("Yeso‑ka yo‑yose mai tamine 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ato 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Yes 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (jaa)", () => {
		const samples = [
			"Yeso‑ka yo‑yose mai tamine 1:1",
			"Ato 1:1",
			"Yes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (jaa)", () => {
		assert.equal(p.parse("Homa 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Hom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Hm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (jaa)", () => {
		const samples = [
			"Homa 1:1",
			"Hom 1:1",
			"Hm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (jaa)", () => {
		assert.equal(p.parse("Korito daidi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (jaa)", () => {
		const samples = [
			"Korito daidi 1:1",
			"1Ko 1:1",
			"1 Korito 1:1",
			"1 Ko 1:1",
			"1. Korito 1:1",
			"1. Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (jaa)", () => {
		assert.equal(p.parse("Korito yoto‑ke 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (jaa)", () => {
		const samples = [
			"Korito yoto‑ke 1:1",
			"2Ko 1:1",
			"2 Korito 1:1",
			"2 Ko 1:1",
			"2. Korito 1:1",
			"2. Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (jaa)", () => {
		assert.equal(p.parse("Koroso 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kor 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (jaa)", () => {
		const samples = [
			"Koroso 1:1",
			"Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (jaa)", () => {
		assert.equal(p.parse("Karatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Karasia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kar 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (jaa)", () => {
		const samples = [
			"Karatiya 1:1",
			"Karasia 1:1",
			"Kar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (jaa)", () => {
		assert.equal(p.parse("Efesiyo 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (jaa)", () => {
		const samples = [
			"Efesiyo 1:1",
			"Efeso 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (jaa)", () => {
		assert.equal(p.parse("Firibo 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Frb 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (jaa)", () => {
		const samples = [
			"Firibo 1:1",
			"Frb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (jaa)", () => {
		assert.equal(p.parse("Tesaronika daidi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (jaa)", () => {
		const samples = [
			"Tesaronika daidi 1:1",
			"1Te 1:1",
			"1 Tesaronika 1:1",
			"1 Te 1:1",
			"1. Tesaronika 1:1",
			"1. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (jaa)", () => {
		assert.equal(p.parse("Tesaronika yoto‑ke 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (jaa)", () => {
		const samples = [
			"Tesaronika yoto‑ke 1:1",
			"2Te 1:1",
			"2 Tesaronika 1:1",
			"2 Te 1:1",
			"2. Tesaronika 1:1",
			"2. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (jaa)", () => {
		assert.equal(p.parse("1 Timotio 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotio 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Timoti daidi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (jaa)", () => {
		const samples = [
			"1 Timotio 1:1",
			"1 Ti 1:1",
			"1. Timotio 1:1",
			"1. Ti 1:1",
			"Timoti daidi 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (jaa)", () => {
		assert.equal(p.parse("2 Timotio 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotio 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Timoti yoto‑ke 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (jaa)", () => {
		const samples = [
			"2 Timotio 1:1",
			"2 Ti 1:1",
			"2. Timotio 1:1",
			"2. Ti 1:1",
			"Timoti yoto‑ke 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (jaa)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (jaa)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (jaa)", () => {
		assert.equal(p.parse("Firemo 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Firimo 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Frm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (jaa)", () => {
		const samples = [
			"Firemo 1:1",
			"Firimo 1:1",
			"Frm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (jaa)", () => {
		assert.equal(p.parse("Ihayeo Mati 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebereo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Iha 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (jaa)", () => {
		const samples = [
			"Ihayeo Mati 1:1",
			"Ebereo 1:1",
			"Iha 1:1",
			"Eb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (jaa)", () => {
		assert.equal(p.parse("Tiyako 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tiako 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tia 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tiy 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (jaa)", () => {
		const samples = [
			"Tiyako 1:1",
			"Tiako 1:1",
			"Tia 1:1",
			"Tiy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (jaa)", () => {
		assert.equal(p.parse("1 Betiro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Be 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Betiro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Be 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Bedoro daidi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Be 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (jaa)", () => {
		const samples = [
			"1 Betiro 1:1",
			"1 Be 1:1",
			"1. Betiro 1:1",
			"1. Be 1:1",
			"Bedoro daidi 1:1",
			"1Be 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (jaa)", () => {
		assert.equal(p.parse("2 Betiro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Be 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Betiro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Be 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Bedoro yoto‑ke 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Be 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (jaa)", () => {
		const samples = [
			"2 Betiro 1:1",
			"2 Be 1:1",
			"2. Betiro 1:1",
			"2. Be 1:1",
			"Bedoro yoto‑ke 1:1",
			"2Be 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (jaa)", () => {
		assert.equal(p.parse("Yoda‑ka yama hani 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yota 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yod 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yot 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (jaa)", () => {
		const samples = [
			"Yoda‑ka yama hani 1:1",
			"Yota 1:1",
			"Yod 1:1",
			"Yot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (jaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (jaa)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yowaho daidi - Yowaho faina").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yowaho daidi – Yowaho faina").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yowaho daidi — Yowaho faina").osis(), "1John.1-3John.1");
	});
});
