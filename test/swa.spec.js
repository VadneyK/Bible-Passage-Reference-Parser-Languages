import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/swa.js";

describe("Localized book Gen (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (swa)", () => {
		assert.equal(p.parse("Kitabu cha Kwanza cha Musa 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mwanzo 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mwa 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (swa)", () => {
		const samples = [
			"Kitabu cha Kwanza cha Musa 1:1",
			"Mwanzo 1:1",
			"Gen 1:1",
			"Mwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (swa)", () => {
		assert.equal(p.parse("Kitabu cha Pili cha Musa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kutoka 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kut 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (swa)", () => {
		const samples = [
			"Kitabu cha Pili cha Musa 1:1",
			"Kutoka 1:1",
			"Exod 1:1",
			"Kut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (swa)", () => {
		assert.equal(p.parse("Danieli na Makuhani wa Beli 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (swa)", () => {
		const samples = [
			"Danieli na Makuhani wa Beli 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (swa)", () => {
		assert.equal(p.parse("Kitabu cha Tatu cha Musa 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Mambo ya Walawi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Walawi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Law 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Wal 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (swa)", () => {
		const samples = [
			"Kitabu cha Tatu cha Musa 1:1",
			"Mambo ya Walawi 1:1",
			"Walawi 1:1",
			"Law 1:1",
			"Lev 1:1",
			"Wal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (swa)", () => {
		assert.equal(p.parse("Kitabu cha Nne cha Musa 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Hesabu 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Hes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (swa)", () => {
		const samples = [
			"Kitabu cha Nne cha Musa 1:1",
			"Hesabu 1:1",
			"Hes 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (swa)", () => {
		assert.equal(p.parse("Yoshua bin Sira 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sira 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("YbS 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (swa)", () => {
		const samples = [
			"Yoshua bin Sira 1:1",
			"Sira 1:1",
			"Sir 1:1",
			"YbS 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (swa)", () => {
		assert.equal(p.parse("Hekima ya Solomoni 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Hekima 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Hek 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (swa)", () => {
		const samples = [
			"Hekima ya Solomoni 1:1",
			"Hekima 1:1",
			"Hek 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (swa)", () => {
		assert.equal(p.parse("Maombolezo ya Yeremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Maombolezo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mao 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Omb 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (swa)", () => {
		const samples = [
			"Maombolezo ya Yeremia 1:1",
			"Maombolezo 1:1",
			"Lam 1:1",
			"Mao 1:1",
			"Omb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (swa)", () => {
		assert.equal(p.parse("Barua ya Yeremia 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (swa)", () => {
		const samples = [
			"Barua ya Yeremia 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (swa)", () => {
		assert.equal(p.parse("Ufunua wa Yohana 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ufunuo wa Yohana 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ufunuo wa Yohane 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ufunuo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ufu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Uf 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (swa)", () => {
		const samples = [
			"Ufunua wa Yohana 1:1",
			"Ufunuo wa Yohana 1:1",
			"Ufunuo wa Yohane 1:1",
			"Ufunuo 1:1",
			"Rev 1:1",
			"Ufu 1:1",
			"Uf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (swa)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (swa)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (swa)", () => {
		assert.equal(p.parse("Kitabu cha Tano cha Musa 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kumbukumbu la Sheria 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kumbukumbu la Torati 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kumbukumbu 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kumb 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kum 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (swa)", () => {
		const samples = [
			"Kitabu cha Tano cha Musa 1:1",
			"Kumbukumbu la Sheria 1:1",
			"Kumbukumbu la Torati 1:1",
			"Kumbukumbu 1:1",
			"Deut 1:1",
			"Kumb 1:1",
			"Kum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (swa)", () => {
		assert.equal(p.parse("Yoshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (swa)", () => {
		const samples = [
			"Yoshua 1:1",
			"Josh 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (swa)", () => {
		assert.equal(p.parse("Waamuzi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Waam 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Amu 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (swa)", () => {
		const samples = [
			"Waamuzi 1:1",
			"Judg 1:1",
			"Waam 1:1",
			"Amu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (swa)", () => {
		assert.equal(p.parse("Kitabu cha Ruthi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Kitabu cha Ruthu 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruthi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruthu 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (swa)", () => {
		const samples = [
			"Kitabu cha Ruthi 1:1",
			"Kitabu cha Ruthu 1:1",
			"Ruthi 1:1",
			"Ruthu 1:1",
			"Ruth 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (swa)", () => {
		assert.equal(p.parse("Kitabu cha Kwanza cha Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Kwanza Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Kwanza. Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ezra 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (swa)", () => {
		const samples = [
			"Kitabu cha Kwanza cha Ezra 1:1",
			"1 Ezra 1:1",
			"1Esd 1:1",
			"Kwanza Ezra 1:1",
			"Kwanza. Ezra 1:1",
			"I Ezra 1:1",
			"I. Ezra 1:1",
			"1. Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (swa)", () => {
		assert.equal(p.parse("Kitabu cha Pili cha Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Pili Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Pili. Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ezra 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (swa)", () => {
		const samples = [
			"Kitabu cha Pili cha Ezra 1:1",
			"2 Ezra 1:1",
			"2Esd 1:1",
			"Pili Ezra 1:1",
			"Pili. Ezra 1:1",
			"II Ezra 1:1",
			"II. Ezra 1:1",
			"2. Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (swa)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (swa)", () => {
		const samples = [
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (swa)", () => {
		assert.equal(p.parse("Isaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (swa)", () => {
		const samples = [
			"Isaya 1:1",
			"Isa 1:1",
			"Is 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (swa)", () => {
		assert.equal(p.parse("Kwanza Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Kwanza Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Kwanza Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Kwanza. Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Kwanza. Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Kwanza. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Kitabu cha Kwanza cha Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Samueli I 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (swa)", () => {
		const samples = [
			"Kwanza Samueli 1:1",
			"Kwanza Samweli 1:1",
			"Kwanza Sam 1:1",
			"Kwanza. Samueli 1:1",
			"Kwanza. Samweli 1:1",
			"Kwanza. Sam 1:1",
			"I Samueli 1:1",
			"I Samweli 1:1",
			"I Sam 1:1",
			"I. Samueli 1:1",
			"I. Samweli 1:1",
			"I. Sam 1:1",
			"1 Samueli 1:1",
			"1 Samweli 1:1",
			"1 Sam 1:1",
			"1. Samueli 1:1",
			"1. Samweli 1:1",
			"1. Sam 1:1",
			"Kitabu cha Kwanza cha Samueli 1:1",
			"Samueli I 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (swa)", () => {
		assert.equal(p.parse("Pili Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Pili Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Pili Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Pili. Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Pili. Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Pili. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Kitabu cha Pili cha Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Samueli II 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (swa)", () => {
		const samples = [
			"Pili Samueli 1:1",
			"Pili Samweli 1:1",
			"Pili Sam 1:1",
			"Pili. Samueli 1:1",
			"Pili. Samweli 1:1",
			"Pili. Sam 1:1",
			"II Samueli 1:1",
			"II Samweli 1:1",
			"II Sam 1:1",
			"II. Samueli 1:1",
			"II. Samweli 1:1",
			"II. Sam 1:1",
			"2 Samueli 1:1",
			"2 Samweli 1:1",
			"2 Sam 1:1",
			"2. Samueli 1:1",
			"2. Samweli 1:1",
			"2. Sam 1:1",
			"Kitabu cha Pili cha Samueli 1:1",
			"Samueli II 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (swa)", () => {
		assert.equal(p.parse("Kwanza Wafalme 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Kwanza Fal 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Kwanza. Wafalme 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Kwanza. Fal 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Wafalme 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Fal 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Wafalme 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Fal 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Wafalme 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Fal 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Wafalme 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Fal 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Kitabu cha Kwanza cha Wafalme 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Wafalme I 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (swa)", () => {
		const samples = [
			"Kwanza Wafalme 1:1",
			"Kwanza Fal 1:1",
			"Kwanza. Wafalme 1:1",
			"Kwanza. Fal 1:1",
			"I Wafalme 1:1",
			"I Fal 1:1",
			"I. Wafalme 1:1",
			"I. Fal 1:1",
			"1 Wafalme 1:1",
			"1 Fal 1:1",
			"1. Wafalme 1:1",
			"1. Fal 1:1",
			"Kitabu cha Kwanza cha Wafalme 1:1",
			"Wafalme I 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (swa)", () => {
		assert.equal(p.parse("Pili Wafalme 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Pili Fal 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Pili. Wafalme 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Pili. Fal 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Wafalme 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Fal 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Wafalme 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Fal 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Wafalme 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Fal 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Wafalme 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Fal 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Kitabu cha Pili cha Wafalme 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Wafalme II 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (swa)", () => {
		const samples = [
			"Pili Wafalme 1:1",
			"Pili Fal 1:1",
			"Pili. Wafalme 1:1",
			"Pili. Fal 1:1",
			"II Wafalme 1:1",
			"II Fal 1:1",
			"II. Wafalme 1:1",
			"II. Fal 1:1",
			"2 Wafalme 1:1",
			"2 Fal 1:1",
			"2. Wafalme 1:1",
			"2. Fal 1:1",
			"Kitabu cha Pili cha Wafalme 1:1",
			"Wafalme II 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (swa)", () => {
		assert.equal(p.parse("Kwanza Mambo ya Nyakati 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Kwanza Nya 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Kwanza. Mambo ya Nyakati 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Kwanza. Nya 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Mambo ya Nyakati 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Nya 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Mambo ya Nyakati 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Nya 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Mambo ya Nyakati 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Nya 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Mambo ya Nyakati 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Nya 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Mambo ya Nyakati I 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (swa)", () => {
		const samples = [
			"Kwanza Mambo ya Nyakati 1:1",
			"Kwanza Nya 1:1",
			"Kwanza. Mambo ya Nyakati 1:1",
			"Kwanza. Nya 1:1",
			"I Mambo ya Nyakati 1:1",
			"I Nya 1:1",
			"I. Mambo ya Nyakati 1:1",
			"I. Nya 1:1",
			"1 Mambo ya Nyakati 1:1",
			"1 Nya 1:1",
			"1. Mambo ya Nyakati 1:1",
			"1. Nya 1:1",
			"Mambo ya Nyakati I 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (swa)", () => {
		assert.equal(p.parse("Pili Mambo ya Nyakati 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Pili Nya 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Pili. Mambo ya Nyakati 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Pili. Nya 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Mambo ya Nyakati 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Nya 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Mambo ya Nyakati 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Nya 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Mambo ya Nyakati 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Nya 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Mambo ya Nyakati 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Nya 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Mambo ya Nyakati II 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (swa)", () => {
		const samples = [
			"Pili Mambo ya Nyakati 1:1",
			"Pili Nya 1:1",
			"Pili. Mambo ya Nyakati 1:1",
			"Pili. Nya 1:1",
			"II Mambo ya Nyakati 1:1",
			"II Nya 1:1",
			"II. Mambo ya Nyakati 1:1",
			"II. Nya 1:1",
			"2 Mambo ya Nyakati 1:1",
			"2 Nya 1:1",
			"2. Mambo ya Nyakati 1:1",
			"2. Nya 1:1",
			"Mambo ya Nyakati II 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (swa)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (swa)", () => {
		const samples = [
			"Nehemia 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (swa)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (swa)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (swa)", () => {
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (swa)", () => {
		const samples = [
			"Esther 1:1",
			"Ester 1:1",
			"Esta 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (swa)", () => {
		assert.equal(p.parse("Kitabu cha Ayubu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Kitabu cha Yobu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ayubu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yobu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ayu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yob 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (swa)", () => {
		const samples = [
			"Kitabu cha Ayubu 1:1",
			"Kitabu cha Yobu 1:1",
			"Ayubu 1:1",
			"Yobu 1:1",
			"Ayu 1:1",
			"Job 1:1",
			"Yob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (swa)", () => {
		assert.equal(p.parse("Zaburi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zab 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (swa)", () => {
		const samples = [
			"Zaburi 1:1",
			"Zab 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (swa)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (swa)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (swa)", () => {
		assert.equal(p.parse("Methali 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mithali 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Meth 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mith 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mit 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (swa)", () => {
		const samples = [
			"Methali 1:1",
			"Mithali 1:1",
			"Meth 1:1",
			"Mith 1:1",
			"Prov 1:1",
			"Mit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (swa)", () => {
		assert.equal(p.parse("Mhubiri 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mhu 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (swa)", () => {
		const samples = [
			"Mhubiri 1:1",
			"Eccl 1:1",
			"Mhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (swa)", () => {
		assert.equal(p.parse("Wimbo wa Vijana Watatu 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (swa)", () => {
		const samples = [
			"Wimbo wa Vijana Watatu 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (swa)", () => {
		assert.equal(p.parse("Wimbo Ulio Bora 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wimbo Bora 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wim 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (swa)", () => {
		const samples = [
			"Wimbo Ulio Bora 1:1",
			"Wimbo Bora 1:1",
			"Song 1:1",
			"Wim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (swa)", () => {
		assert.equal(p.parse("Yeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (swa)", () => {
		const samples = [
			"Yeremia 1:1",
			"Jer 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (swa)", () => {
		assert.equal(p.parse("Ezekieli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (swa)", () => {
		const samples = [
			"Ezekieli 1:1",
			"Ezek 1:1",
			"Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (swa)", () => {
		assert.equal(p.parse("Danieli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (swa)", () => {
		const samples = [
			"Danieli 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (swa)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (swa)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (swa)", () => {
		assert.equal(p.parse("Yoeli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoe 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (swa)", () => {
		const samples = [
			"Yoeli 1:1",
			"Joel 1:1",
			"Yoe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (swa)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (swa)", () => {
		const samples = [
			"Amosi 1:1",
			"Amos 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (swa)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (swa)", () => {
		const samples = [
			"Obadia 1:1",
			"Obad 1:1",
			"Oba 1:1",
			"Ob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (swa)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (swa)", () => {
		const samples = [
			"Jonah 1:1",
			"Yona 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (swa)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mik 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (swa)", () => {
		const samples = [
			"Mika 1:1",
			"Mic 1:1",
			"Mik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (swa)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (swa)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (swa)", () => {
		assert.equal(p.parse("Habakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (swa)", () => {
		const samples = [
			"Habakuki 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (swa)", () => {
		assert.equal(p.parse("Sefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (swa)", () => {
		const samples = [
			"Sefania 1:1",
			"Zeph 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (swa)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (swa)", () => {
		const samples = [
			"Hagai 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (swa)", () => {
		assert.equal(p.parse("Zekaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (swa)", () => {
		const samples = [
			"Zekaria 1:1",
			"Zech 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (swa)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (swa)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (swa)", () => {
		assert.equal(p.parse("Injili ya Mathayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mathayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Math 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (swa)", () => {
		const samples = [
			"Injili ya Mathayo 1:1",
			"Mathayo 1:1",
			"Matayo 1:1",
			"Math 1:1",
			"Matt 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (swa)", () => {
		assert.equal(p.parse("Injili ya Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (swa)", () => {
		const samples = [
			"Injili ya Marko 1:1",
			"Marko 1:1",
			"Mark 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (swa)", () => {
		assert.equal(p.parse("Injili ya Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (swa)", () => {
		const samples = [
			"Injili ya Luka 1:1",
			"Luka 1:1",
			"Luke 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (swa)", () => {
		assert.equal(p.parse("Waraka wa Kwanza wa Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Barua ya Kwanza ya Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Yohane I 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Kwanza Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Kwanza Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Kwanza Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Kwanza. Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Kwanza. Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Kwanza. Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (swa)", () => {
		const samples = [
			"Waraka wa Kwanza wa Yohane 1:1",
			"Barua ya Kwanza ya Yohane 1:1",
			"Yohane I 1:1",
			"1 Yohana 1:1",
			"1John 1:1",
			"1 Yoh 1:1",
			"Kwanza Yohana 1:1",
			"Kwanza Yohane 1:1",
			"Kwanza Yoh 1:1",
			"Kwanza. Yohana 1:1",
			"Kwanza. Yohane 1:1",
			"Kwanza. Yoh 1:1",
			"I Yohana 1:1",
			"I Yohane 1:1",
			"I Yoh 1:1",
			"I. Yohana 1:1",
			"I. Yohane 1:1",
			"I. Yoh 1:1",
			"1 Yohane 1:1",
			"1. Yohana 1:1",
			"1. Yohane 1:1",
			"1. Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (swa)", () => {
		assert.equal(p.parse("Waraka wa Pili wa Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Barua ya Pili ya Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Yohane II 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Pili Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Pili Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Pili Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Pili. Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Pili. Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Pili. Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (swa)", () => {
		const samples = [
			"Waraka wa Pili wa Yohane 1:1",
			"Barua ya Pili ya Yohane 1:1",
			"Yohane II 1:1",
			"2 Yohana 1:1",
			"2John 1:1",
			"2 Yoh 1:1",
			"Pili Yohana 1:1",
			"Pili Yohane 1:1",
			"Pili Yoh 1:1",
			"Pili. Yohana 1:1",
			"Pili. Yohane 1:1",
			"Pili. Yoh 1:1",
			"II Yohana 1:1",
			"II Yohane 1:1",
			"II Yoh 1:1",
			"II. Yohana 1:1",
			"II. Yohane 1:1",
			"II. Yoh 1:1",
			"2 Yohane 1:1",
			"2. Yohana 1:1",
			"2. Yohane 1:1",
			"2. Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (swa)", () => {
		assert.equal(p.parse("Waraka wa Tatu wa Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Barua ya Tatu ya Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Yohane III 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tatu Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tatu Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tatu Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tatu. Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tatu. Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tatu. Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (swa)", () => {
		const samples = [
			"Waraka wa Tatu wa Yohane 1:1",
			"Barua ya Tatu ya Yohane 1:1",
			"Yohane III 1:1",
			"3 Yohana 1:1",
			"3John 1:1",
			"3 Yoh 1:1",
			"Tatu Yohana 1:1",
			"Tatu Yohane 1:1",
			"Tatu Yoh 1:1",
			"Tatu. Yohana 1:1",
			"Tatu. Yohane 1:1",
			"Tatu. Yoh 1:1",
			"III Yohana 1:1",
			"III Yohane 1:1",
			"III Yoh 1:1",
			"III. Yohana 1:1",
			"III. Yohane 1:1",
			"III. Yoh 1:1",
			"3 Yohane 1:1",
			"3. Yohana 1:1",
			"3. Yohane 1:1",
			"3. Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (swa)", () => {
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Injili ya Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Injili ya Yohane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (swa)", () => {
		const samples = [
			"Yohana 1:1",
			"Yohane 1:1",
			"Yoh 1:1",
			"Injili ya Yohana 1:1",
			"Injili ya Yohane 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (swa)", () => {
		assert.equal(p.parse("Matendo ya Mitume 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Matendo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mdo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (swa)", () => {
		const samples = [
			"Matendo ya Mitume 1:1",
			"Matendo 1:1",
			"Acts 1:1",
			"Mdo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (swa)", () => {
		assert.equal(p.parse("Waraka kwa Waroma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Waraka kwa Warumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Barua kwa Waroma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Waroma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Warumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rum 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (swa)", () => {
		const samples = [
			"Waraka kwa Waroma 1:1",
			"Waraka kwa Warumi 1:1",
			"Barua kwa Waroma 1:1",
			"Waroma 1:1",
			"Warumi 1:1",
			"Rom 1:1",
			"Rum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (swa)", () => {
		assert.equal(p.parse("Kwanza Wakorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kwanza Wakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kwanza Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kwanza. Wakorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kwanza. Wakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kwanza. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Wakorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Wakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Wakorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Wakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Wakorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Wakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Wakorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Wakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Waraka wa Kwanza kwa Wakorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Barua ya Kwanza kwa Wakorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Waraka wa Kwanza kwa Wakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Wakorintho I 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (swa)", () => {
		const samples = [
			"Kwanza Wakorintho 1:1",
			"Kwanza Wakorinto 1:1",
			"Kwanza Kor 1:1",
			"Kwanza. Wakorintho 1:1",
			"Kwanza. Wakorinto 1:1",
			"Kwanza. Kor 1:1",
			"I Wakorintho 1:1",
			"I Wakorinto 1:1",
			"I Kor 1:1",
			"I. Wakorintho 1:1",
			"I. Wakorinto 1:1",
			"I. Kor 1:1",
			"1 Wakorintho 1:1",
			"1 Wakorinto 1:1",
			"1 Kor 1:1",
			"1. Wakorintho 1:1",
			"1. Wakorinto 1:1",
			"1. Kor 1:1",
			"Waraka wa Kwanza kwa Wakorintho 1:1",
			"Barua ya Kwanza kwa Wakorintho 1:1",
			"Waraka wa Kwanza kwa Wakorinto 1:1",
			"Wakorintho I 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (swa)", () => {
		assert.equal(p.parse("Pili Wakorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pili Wakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pili Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pili. Wakorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pili. Wakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pili. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Wakorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Wakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Wakorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Wakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Wakorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Wakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Wakorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Wakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Waraka wa Pili kwa Wakorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Barua ya Pili kwa Wakorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Waraka wa Pili kwa Wakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Wakorintho II 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (swa)", () => {
		const samples = [
			"Pili Wakorintho 1:1",
			"Pili Wakorinto 1:1",
			"Pili Kor 1:1",
			"Pili. Wakorintho 1:1",
			"Pili. Wakorinto 1:1",
			"Pili. Kor 1:1",
			"II Wakorintho 1:1",
			"II Wakorinto 1:1",
			"II Kor 1:1",
			"II. Wakorintho 1:1",
			"II. Wakorinto 1:1",
			"II. Kor 1:1",
			"2 Wakorintho 1:1",
			"2 Wakorinto 1:1",
			"2 Kor 1:1",
			"2. Wakorintho 1:1",
			"2. Wakorinto 1:1",
			"2. Kor 1:1",
			"Waraka wa Pili kwa Wakorintho 1:1",
			"Barua ya Pili kwa Wakorintho 1:1",
			"Waraka wa Pili kwa Wakorinto 1:1",
			"Wakorintho II 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (swa)", () => {
		assert.equal(p.parse("Barua kwa Wagalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Wagalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (swa)", () => {
		const samples = [
			"Barua kwa Wagalatia 1:1",
			"Wagalatia 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (swa)", () => {
		assert.equal(p.parse("Waraka kwa Waefeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Barua kwa Waefeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Waefeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (swa)", () => {
		const samples = [
			"Waraka kwa Waefeso 1:1",
			"Barua kwa Waefeso 1:1",
			"Waefeso 1:1",
			"Efe 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (swa)", () => {
		assert.equal(p.parse("Waraka kwa Wafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Barua kwa Wafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Wafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (swa)", () => {
		const samples = [
			"Waraka kwa Wafilipi 1:1",
			"Barua kwa Wafilipi 1:1",
			"Wafilipi 1:1",
			"Phil 1:1",
			"Fil 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (swa)", () => {
		assert.equal(p.parse("Waraka kwa Wakolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Barua kwa Wakolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Wakolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (swa)", () => {
		const samples = [
			"Waraka kwa Wakolosai 1:1",
			"Barua kwa Wakolosai 1:1",
			"Wakolosai 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (swa)", () => {
		assert.equal(p.parse("Kwanza Wathesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Kwanza Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Kwanza The 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Kwanza Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Kwanza. Wathesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Kwanza. Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Kwanza. The 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Kwanza. Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Wathesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I The 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Wathesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. The 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Wathesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 The 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Wathesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. The 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Waraka wa Kwanza kwa Wathesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Waraka wa Kwanza kwa Wathesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Barua ya Kwanza kwa Wathesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Wathesalonike I 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (swa)", () => {
		const samples = [
			"Kwanza Wathesalonike 1:1",
			"Kwanza Thes 1:1",
			"Kwanza The 1:1",
			"Kwanza Th 1:1",
			"Kwanza. Wathesalonike 1:1",
			"Kwanza. Thes 1:1",
			"Kwanza. The 1:1",
			"Kwanza. Th 1:1",
			"I Wathesalonike 1:1",
			"I Thes 1:1",
			"I The 1:1",
			"I Th 1:1",
			"I. Wathesalonike 1:1",
			"I. Thes 1:1",
			"I. The 1:1",
			"I. Th 1:1",
			"1 Wathesalonike 1:1",
			"1 Thes 1:1",
			"1 The 1:1",
			"1 Th 1:1",
			"1. Wathesalonike 1:1",
			"1. Thes 1:1",
			"1. The 1:1",
			"1. Th 1:1",
			"Waraka wa Kwanza kwa Wathesalonike 1:1",
			"Waraka wa Kwanza kwa Wathesaloniki 1:1",
			"Barua ya Kwanza kwa Wathesalonike 1:1",
			"Wathesalonike I 1:1",
			"1Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (swa)", () => {
		assert.equal(p.parse("Pili Wathesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pili Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pili The 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pili Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pili. Wathesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pili. Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pili. The 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pili. Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Wathesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II The 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Wathesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. The 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Wathesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 The 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Wathesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. The 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Waraka wa Pili kwa Wathesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Waraka wa Pili kwa Wathesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Barua ya Pili kwa Wathesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Wathesalonike II 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (swa)", () => {
		const samples = [
			"Pili Wathesalonike 1:1",
			"Pili Thes 1:1",
			"Pili The 1:1",
			"Pili Th 1:1",
			"Pili. Wathesalonike 1:1",
			"Pili. Thes 1:1",
			"Pili. The 1:1",
			"Pili. Th 1:1",
			"II Wathesalonike 1:1",
			"II Thes 1:1",
			"II The 1:1",
			"II Th 1:1",
			"II. Wathesalonike 1:1",
			"II. Thes 1:1",
			"II. The 1:1",
			"II. Th 1:1",
			"2 Wathesalonike 1:1",
			"2 Thes 1:1",
			"2 The 1:1",
			"2 Th 1:1",
			"2. Wathesalonike 1:1",
			"2. Thes 1:1",
			"2. The 1:1",
			"2. Th 1:1",
			"Waraka wa Pili kwa Wathesalonike 1:1",
			"Waraka wa Pili kwa Wathesaloniki 1:1",
			"Barua ya Pili kwa Wathesalonike 1:1",
			"Wathesalonike II 1:1",
			"2Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (swa)", () => {
		assert.equal(p.parse("Kwanza Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Kwanza Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Kwanza. Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Kwanza. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Waraka wa Kwanza kwa Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Barua ya Kwanza kwa Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Timotheo I 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (swa)", () => {
		const samples = [
			"Kwanza Timotheo 1:1",
			"Kwanza Tim 1:1",
			"Kwanza. Timotheo 1:1",
			"Kwanza. Tim 1:1",
			"I Timotheo 1:1",
			"I Tim 1:1",
			"I. Timotheo 1:1",
			"I. Tim 1:1",
			"1 Timotheo 1:1",
			"1 Tim 1:1",
			"1. Timotheo 1:1",
			"1. Tim 1:1",
			"Waraka wa Kwanza kwa Timotheo 1:1",
			"Barua ya Kwanza kwa Timotheo 1:1",
			"Timotheo I 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (swa)", () => {
		assert.equal(p.parse("Pili Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pili Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pili. Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pili. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Waraka wa Pili kwa Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Barua ya Pili kwa Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Timotheo II 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (swa)", () => {
		const samples = [
			"Pili Timotheo 1:1",
			"Pili Tim 1:1",
			"Pili. Timotheo 1:1",
			"Pili. Tim 1:1",
			"II Timotheo 1:1",
			"II Tim 1:1",
			"II. Timotheo 1:1",
			"II. Tim 1:1",
			"2 Timotheo 1:1",
			"2 Tim 1:1",
			"2. Timotheo 1:1",
			"2. Tim 1:1",
			"Waraka wa Pili kwa Timotheo 1:1",
			"Barua ya Pili kwa Timotheo 1:1",
			"Timotheo II 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (swa)", () => {
		assert.equal(p.parse("Waraka kwa Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Barua kwa Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (swa)", () => {
		const samples = [
			"Waraka kwa Tito 1:1",
			"Barua kwa Tito 1:1",
			"Titus 1:1",
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (swa)", () => {
		assert.equal(p.parse("Waraka kwa Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Barua kwa Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Film 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (swa)", () => {
		const samples = [
			"Waraka kwa Filemoni 1:1",
			"Barua kwa Filemoni 1:1",
			"Filemoni 1:1",
			"Film 1:1",
			"Phlm 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (swa)", () => {
		assert.equal(p.parse("Waraka kwa Waebrania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Barua kwa Waebrania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Waebrania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (swa)", () => {
		const samples = [
			"Waraka kwa Waebrania 1:1",
			"Barua kwa Waebrania 1:1",
			"Waebrania 1:1",
			"Ebr 1:1",
			"Heb 1:1",
			"Eb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (swa)", () => {
		assert.equal(p.parse("Waraka wa Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Barua ya Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (swa)", () => {
		const samples = [
			"Waraka wa Yakobo 1:1",
			"Barua ya Yakobo 1:1",
			"Yakobo 1:1",
			"Jas 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (swa)", () => {
		assert.equal(p.parse("Kwanza Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Kwanza Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Kwanza. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Kwanza. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Waraka wa Kwanza wa Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Barua ya Kwanza ya Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Petro I 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (swa)", () => {
		const samples = [
			"Kwanza Petro 1:1",
			"Kwanza Pet 1:1",
			"Kwanza. Petro 1:1",
			"Kwanza. Pet 1:1",
			"I Petro 1:1",
			"I Pet 1:1",
			"I. Petro 1:1",
			"I. Pet 1:1",
			"1 Petro 1:1",
			"1 Pet 1:1",
			"1. Petro 1:1",
			"1. Pet 1:1",
			"Waraka wa Kwanza wa Petro 1:1",
			"Barua ya Kwanza ya Petro 1:1",
			"Petro I 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (swa)", () => {
		assert.equal(p.parse("Pili Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pili Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pili. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pili. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Waraka wa Pili wa Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Barua ya Pili ya Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Petro II 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (swa)", () => {
		const samples = [
			"Pili Petro 1:1",
			"Pili Pet 1:1",
			"Pili. Petro 1:1",
			"Pili. Pet 1:1",
			"II Petro 1:1",
			"II Pet 1:1",
			"II. Petro 1:1",
			"II. Pet 1:1",
			"2 Petro 1:1",
			"2 Pet 1:1",
			"2. Petro 1:1",
			"2. Pet 1:1",
			"Waraka wa Pili wa Petro 1:1",
			"Barua ya Pili ya Petro 1:1",
			"Petro II 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (swa)", () => {
		assert.equal(p.parse("Barua ya Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (swa)", () => {
		const samples = [
			"Barua ya Yuda 1:1",
			"Jude 1:1",
			"Yuda 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (swa)", () => {
		assert.equal(p.parse("Tobiti 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (swa)", () => {
		const samples = [
			"Tobiti 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (swa)", () => {
		assert.equal(p.parse("Yudithi 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Yudith 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Yuditi 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Yudit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Yudt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (swa)", () => {
		const samples = [
			"Yudithi 1:1",
			"Yudith 1:1",
			"Yuditi 1:1",
			"Yudit 1:1",
			"Yudt 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (swa)", () => {
		assert.equal(p.parse("Baruku 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruk 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (swa)", () => {
		const samples = [
			"Baruku 1:1",
			"Baruk 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (swa)", () => {
		assert.equal(p.parse("Susana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (swa)", () => {
		const samples = [
			"Susana 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (swa)", () => {
		assert.equal(p.parse("Kwanza Wamakabayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Kwanza Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Kwanza. Wamakabayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Kwanza. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Wamakabayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Wamakabayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Wamakabayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Wamakabayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Kitabu cha Wamakabayo I 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Wamakabayo I 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (swa)", () => {
		const samples = [
			"Kwanza Wamakabayo 1:1",
			"Kwanza Mak 1:1",
			"Kwanza. Wamakabayo 1:1",
			"Kwanza. Mak 1:1",
			"I Wamakabayo 1:1",
			"I Mak 1:1",
			"I. Wamakabayo 1:1",
			"I. Mak 1:1",
			"1 Wamakabayo 1:1",
			"1 Mak 1:1",
			"1. Wamakabayo 1:1",
			"1. Mak 1:1",
			"Kitabu cha Wamakabayo I 1:1",
			"Wamakabayo I 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (swa)", () => {
		assert.equal(p.parse("Pili Wamakabayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Pili Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Pili. Wamakabayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Pili. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Wamakabayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Wamakabayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Wamakabayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Wamakabayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Kitabu cha Wamakabayo II 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Wamakabayo II 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (swa)", () => {
		const samples = [
			"Pili Wamakabayo 1:1",
			"Pili Mak 1:1",
			"Pili. Wamakabayo 1:1",
			"Pili. Mak 1:1",
			"II Wamakabayo 1:1",
			"II Mak 1:1",
			"II. Wamakabayo 1:1",
			"II. Mak 1:1",
			"2 Wamakabayo 1:1",
			"2 Mak 1:1",
			"2. Wamakabayo 1:1",
			"2. Mak 1:1",
			"Kitabu cha Wamakabayo II 1:1",
			"Wamakabayo II 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (swa)", () => {
		assert.equal(p.parse("Tatu Wamakabayo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tatu Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tatu. Wamakabayo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tatu. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Wamakabayo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Wamakabayo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Wamakabayo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Wamakabayo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Kitabu cha Wamakabayo III 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Wamakabayo III 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (swa)", () => {
		const samples = [
			"Tatu Wamakabayo 1:1",
			"Tatu Mak 1:1",
			"Tatu. Wamakabayo 1:1",
			"Tatu. Mak 1:1",
			"III Wamakabayo 1:1",
			"III Mak 1:1",
			"III. Wamakabayo 1:1",
			"III. Mak 1:1",
			"3 Wamakabayo 1:1",
			"3 Mak 1:1",
			"3. Wamakabayo 1:1",
			"3. Mak 1:1",
			"Kitabu cha Wamakabayo III 1:1",
			"Wamakabayo III 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (swa)", () => {
		assert.equal(p.parse("Nne Wamakabayo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Nne Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Nne. Wamakabayo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Nne. Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Wamakabayo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Wamakabayo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Wamakabayo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Wamakabayo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Kitabu cha Wamakabayo IV 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Wamakabayo IV 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (swa)", () => {
		const samples = [
			"Nne Wamakabayo 1:1",
			"Nne Mak 1:1",
			"Nne. Wamakabayo 1:1",
			"Nne. Mak 1:1",
			"IV Wamakabayo 1:1",
			"IV Mak 1:1",
			"IV. Wamakabayo 1:1",
			"IV. Mak 1:1",
			"4 Wamakabayo 1:1",
			"4 Mak 1:1",
			"4. Wamakabayo 1:1",
			"4. Mak 1:1",
			"Kitabu cha Wamakabayo IV 1:1",
			"Wamakabayo IV 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John,Jonah (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John,Jonah (swa)", () => {
		assert.equal(p.parse("Yn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John,Jonah (swa)", () => {
		const samples = [
			"Yn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (swa)", () => {
		assert.equal(p.parse("Titus 1:1 hadi 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1hadi2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 hadi 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (swa)", () => {
		assert.equal(p.parse("Titus 1:1, sura 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 sura 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (swa)", () => {
		assert.equal(p.parse("Exod 1:1 mistari 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm mistari 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (swa)", () => {
		assert.equal(p.parse("Exod 1:1 taz. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 taz. 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 taz 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 taz 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 na 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 na 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (swa)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (swa)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (swa)", () => {
		assert.deepEqual(p.parse("Lev 1 (SUV)").osis_and_translations(), [["Lev.1","SUV"]]);
		assert.deepEqual(p.parse("Lev 1 (HN)").osis_and_translations(), [["Lev.1","HN"]]);
	});
});
describe("Parser helper should handle book ranges (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (swa)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Waraka wa Kwanza wa Yohane hadi Waraka wa Tatu wa Yohane").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (swa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (swa)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
