import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sna.js";

describe("Localized book Gen (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (sna)", () => {
		assert.equal(p.parse("Genesisi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mavambo 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gene 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mav 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (sna)", () => {
		const samples = [
			"Genesisi 1:1",
			"Mavambo 1:1",
			"Genesi 1:1",
			"Gene 1:1",
			"Gen 1:1",
			"Mav 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (sna)", () => {
		assert.equal(p.parse("Ekisodho 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eksodo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kubuda 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ekis 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eki 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kub 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (sna)", () => {
		const samples = [
			"Ekisodho 1:1",
			"Eksodo 1:1",
			"Kubuda 1:1",
			"Ekis 1:1",
			"Eki 1:1",
			"Kub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (sna)", () => {
		assert.equal(p.parse("Revhitiko 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Revitiko 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Mupiro 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Revhi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Mup 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (sna)", () => {
		const samples = [
			"Revhitiko 1:1",
			"Revitiko 1:1",
			"Mupiro 1:1",
			"Revhi 1:1",
			"Mup 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (sna)", () => {
		assert.equal(p.parse("Kuverengwa 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kuve 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nu 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (sna)", () => {
		const samples = [
			"Kuverengwa 1:1",
			"Numeri 1:1",
			"Kuve 1:1",
			"Num 1:1",
			"Nu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (sna)", () => {
		assert.equal(p.parse("Sira 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (sna)", () => {
		const samples = [
			"Sira 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (sna)", () => {
		assert.equal(p.parse("Ungwaru 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Ungwa 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (sna)", () => {
		const samples = [
			"Ungwaru 1:1",
			"Ungwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (sna)", () => {
		assert.equal(p.parse("Kuungudza KwaJeremiya 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kuungudza kwaJeremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mariro aJeremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kuungudza 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kuungu 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kuung 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kuu 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (sna)", () => {
		const samples = [
			"Kuungudza KwaJeremiya 1:1",
			"Kuungudza kwaJeremia 1:1",
			"Mariro aJeremia 1:1",
			"Kuungudza 1:1",
			"Kuungu 1:1",
			"Kuung 1:1",
			"Kuu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sna)", () => {
		assert.equal(p.parse("Zvakaratidzwa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zvakazarurwa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ɀakazarurwa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zvakaz 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zvak 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zva 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sna)", () => {
		const samples = [
			"Zvakaratidzwa 1:1",
			"Zvakazarurwa 1:1",
			"Ɀakazarurwa 1:1",
			"Zvakaz 1:1",
			"Zvak 1:1",
			"Zva 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (sna)", () => {
		assert.equal(p.parse("Kutsinhira Mutemo 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronomio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dhuteronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dhute 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dhut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (sna)", () => {
		const samples = [
			"Kutsinhira Mutemo 1:1",
			"Deuteronomio 1:1",
			"Dhuteronomi 1:1",
			"Dhute 1:1",
			"Dhut 1:1",
			"Kut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (sna)", () => {
		assert.equal(p.parse("Joshuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (sna)", () => {
		const samples = [
			"Joshuwa 1:1",
			"Joshua 1:1",
			"Josh 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (sna)", () => {
		assert.equal(p.parse("Vatongi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ʋatoŋgi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Vato 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Vat 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (sna)", () => {
		const samples = [
			"Vatongi 1:1",
			"Ʋatoŋgi 1:1",
			"Vato 1:1",
			"Vat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (sna)", () => {
		assert.equal(p.parse("Rute 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (sna)", () => {
		const samples = [
			"Rute 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (sna)", () => {
		assert.equal(p.parse("Isaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (sna)", () => {
		const samples = [
			"Isaya 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (sna)", () => {
		assert.equal(p.parse("1 Samueri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samueri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samueri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samueri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (sna)", () => {
		const samples = [
			"1 Samueri 1:1",
			"1 Samu 1:1",
			"1 Sam 1:1",
			"1. Samueri 1:1",
			"1. Samu 1:1",
			"1. Sam 1:1",
			"I Samueri 1:1",
			"I Samu 1:1",
			"I Sam 1:1",
			"I. Samueri 1:1",
			"I. Samu 1:1",
			"I. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (sna)", () => {
		assert.equal(p.parse("2 Samueri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samueri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samueri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samueri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (sna)", () => {
		const samples = [
			"2 Samueri 1:1",
			"2 Samu 1:1",
			"2 Sam 1:1",
			"2. Samueri 1:1",
			"2. Samu 1:1",
			"2. Sam 1:1",
			"II Samueri 1:1",
			"II Samu 1:1",
			"II Sam 1:1",
			"II. Samueri 1:1",
			"II. Samu 1:1",
			"II. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (sna)", () => {
		assert.equal(p.parse("1 Madzimambo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Madzi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Madzimambo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Madzi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Madzimambo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Madzi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Madzimambo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Madzi 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (sna)", () => {
		const samples = [
			"1 Madzimambo 1:1",
			"1 Madzi 1:1",
			"1. Madzimambo 1:1",
			"1. Madzi 1:1",
			"I Madzimambo 1:1",
			"I Madzi 1:1",
			"I. Madzimambo 1:1",
			"I. Madzi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (sna)", () => {
		assert.equal(p.parse("2 Madzimambo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Madzi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Mad 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Madzimambo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Madzi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mad 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Madzimambo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Madzi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Mad 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Madzimambo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Madzi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Mad 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (sna)", () => {
		const samples = [
			"2 Madzimambo 1:1",
			"2 Madzi 1:1",
			"2 Mad 1:1",
			"2. Madzimambo 1:1",
			"2. Madzi 1:1",
			"2. Mad 1:1",
			"II Madzimambo 1:1",
			"II Madzi 1:1",
			"II Mad 1:1",
			"II. Madzimambo 1:1",
			"II. Madzi 1:1",
			"II. Mad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (sna)", () => {
		assert.equal(p.parse("1 Makoronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Nhoroondo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Makoro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Makor 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Nhor 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Makoronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Nhoroondo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Makoro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Makor 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Nhor 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Makoronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Nhoroondo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Makoro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Makor 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Nhor 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Makoronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Nhoroondo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Makoro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Makor 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Nhor 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (sna)", () => {
		const samples = [
			"1 Makoronike 1:1",
			"1 Nhoroondo 1:1",
			"1 Makoro 1:1",
			"1 Makor 1:1",
			"1 Nhor 1:1",
			"1. Makoronike 1:1",
			"1. Nhoroondo 1:1",
			"1. Makoro 1:1",
			"1. Makor 1:1",
			"1. Nhor 1:1",
			"I Makoronike 1:1",
			"I Nhoroondo 1:1",
			"I Makoro 1:1",
			"I Makor 1:1",
			"I Nhor 1:1",
			"I. Makoronike 1:1",
			"I. Nhoroondo 1:1",
			"I. Makoro 1:1",
			"I. Makor 1:1",
			"I. Nhor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (sna)", () => {
		assert.equal(p.parse("2 Makoronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Nhoroondo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Makoro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Makor 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Nhor 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Makoronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Nhoroondo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Makoro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Makor 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Nhor 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Makoronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Nhoroondo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Makoro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Makor 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Nhor 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Makoronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Nhoroondo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Makoro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Makor 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Nhor 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (sna)", () => {
		const samples = [
			"2 Makoronike 1:1",
			"2 Nhoroondo 1:1",
			"2 Makoro 1:1",
			"2 Makor 1:1",
			"2 Nhor 1:1",
			"2. Makoronike 1:1",
			"2. Nhoroondo 1:1",
			"2. Makoro 1:1",
			"2. Makor 1:1",
			"2. Nhor 1:1",
			"II Makoronike 1:1",
			"II Nhoroondo 1:1",
			"II Makoro 1:1",
			"II Makor 1:1",
			"II Nhor 1:1",
			"II. Makoronike 1:1",
			"II. Nhoroondo 1:1",
			"II. Makoro 1:1",
			"II. Makor 1:1",
			"II. Nhor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (sna)", () => {
		assert.equal(p.parse("Ezira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezi 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (sna)", () => {
		const samples = [
			"Ezira 1:1",
			"Ezra 1:1",
			"Ezi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (sna)", () => {
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehe 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (sna)", () => {
		const samples = [
			"Nehemiya 1:1",
			"Nehemia 1:1",
			"Nehe 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (sna)", () => {
		assert.equal(p.parse("Jobho 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jobhu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jobo 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (sna)", () => {
		const samples = [
			"Jobho 1:1",
			"Jobhu 1:1",
			"Jobo 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (sna)", () => {
		assert.equal(p.parse("Mapisarema 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Mapis 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Nziyo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Mapi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Nzi 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (sna)", () => {
		const samples = [
			"Mapisarema 1:1",
			"Mapis 1:1",
			"Nziyo 1:1",
			"Mapi 1:1",
			"Nzi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (sna)", () => {
		assert.equal(p.parse("Zvirevo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ɀireʋo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Tsumo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Zvir 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Tsu 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Zvi 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (sna)", () => {
		const samples = [
			"Zvirevo 1:1",
			"Ɀireʋo 1:1",
			"Tsumo 1:1",
			"Zvir 1:1",
			"Tsu 1:1",
			"Zvi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (sna)", () => {
		assert.equal(p.parse("Muparidzi 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mupar 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mupa 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (sna)", () => {
		const samples = [
			"Muparidzi 1:1",
			"Mupar 1:1",
			"Mupa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (sna)", () => {
		assert.equal(p.parse("Rwiyo Rukuru rwaSoromoni 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Rwiyo Rukuru 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Rwiyo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Rwi 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (sna)", () => {
		const samples = [
			"Rwiyo Rukuru rwaSoromoni 1:1",
			"Rwiyo Rukuru 1:1",
			"Rwiyo 1:1",
			"Rwi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (sna)", () => {
		assert.equal(p.parse("Jeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jere 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (sna)", () => {
		const samples = [
			"Jeremiya 1:1",
			"Jeremia 1:1",
			"Jere 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (sna)", () => {
		assert.equal(p.parse("Ezekieri 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (sna)", () => {
		const samples = [
			"Ezekieri 1:1",
			"Ezek 1:1",
			"Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (sna)", () => {
		assert.equal(p.parse("Hosiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hose 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (sna)", () => {
		const samples = [
			"Hosiya 1:1",
			"Hosea 1:1",
			"Hose 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (sna)", () => {
		assert.equal(p.parse("Joere 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joeri 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joe 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (sna)", () => {
		const samples = [
			"Joere 1:1",
			"Joeri 1:1",
			"Joe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (sna)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (sna)", () => {
		const samples = [
			"Amosi 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (sna)", () => {
		assert.equal(p.parse("Obhadhiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obhadhia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obhad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obha 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (sna)", () => {
		const samples = [
			"Obhadhiya 1:1",
			"Obhadhia 1:1",
			"Obadia 1:1",
			"Obhad 1:1",
			"Obha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (sna)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (sna)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (sna)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (sna)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (sna)", () => {
		assert.equal(p.parse("Nahumi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (sna)", () => {
		const samples = [
			"Nahumi 1:1",
			"Nahumu 1:1",
			"Nahum 1:1",
			"Nahu 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (sna)", () => {
		assert.equal(p.parse("Habhakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habhakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habha 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habh 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (sna)", () => {
		const samples = [
			"Habhakuki 1:1",
			"Habhakuku 1:1",
			"Habakuki 1:1",
			"Habha 1:1",
			"Habh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (sna)", () => {
		assert.equal(p.parse("Zefaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefan 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefa 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (sna)", () => {
		const samples = [
			"Zefaniya 1:1",
			"Zefania 1:1",
			"Zefan 1:1",
			"Zefa 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (sna)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haga 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (sna)", () => {
		const samples = [
			"Hagai 1:1",
			"Haga 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (sna)", () => {
		assert.equal(p.parse("Zekariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zekaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zekar 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zeka 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (sna)", () => {
		const samples = [
			"Zekariya 1:1",
			"Zekaria 1:1",
			"Zekar 1:1",
			"Zeka 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (sna)", () => {
		assert.equal(p.parse("Maraki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Marak 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mara 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (sna)", () => {
		const samples = [
			"Maraki 1:1",
			"Marak 1:1",
			"Mara 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sna)", () => {
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mate 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sna)", () => {
		const samples = [
			"Mateo 1:1",
			"Mateu 1:1",
			"Mate 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sna)", () => {
		assert.equal(p.parse("Mariko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sna)", () => {
		const samples = [
			"Mariko 1:1",
			"Marko 1:1",
			"Mako 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sna)", () => {
		assert.equal(p.parse("Ruka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sna)", () => {
		const samples = [
			"Ruka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sna)", () => {
		assert.equal(p.parse("1Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joha 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joha 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Johane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Johani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Johan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Joha 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Johane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Johani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Johan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Joha 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Joh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sna)", () => {
		const samples = [
			"1Joh 1:1",
			"1 Johane 1:1",
			"1 Johani 1:1",
			"1 Johan 1:1",
			"1 Joha 1:1",
			"1 Joh 1:1",
			"1. Johane 1:1",
			"1. Johani 1:1",
			"1. Johan 1:1",
			"1. Joha 1:1",
			"1. Joh 1:1",
			"I Johane 1:1",
			"I Johani 1:1",
			"I Johan 1:1",
			"I Joha 1:1",
			"I Joh 1:1",
			"I. Johane 1:1",
			"I. Johani 1:1",
			"I. Johan 1:1",
			"I. Joha 1:1",
			"I. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sna)", () => {
		assert.equal(p.parse("2Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joha 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joha 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Johane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Johani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Johan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Joha 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Johane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Johani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Johan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Joha 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Joh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sna)", () => {
		const samples = [
			"2Joh 1:1",
			"2 Johane 1:1",
			"2 Johani 1:1",
			"2 Johan 1:1",
			"2 Joha 1:1",
			"2 Joh 1:1",
			"2. Johane 1:1",
			"2. Johani 1:1",
			"2. Johan 1:1",
			"2. Joha 1:1",
			"2. Joh 1:1",
			"II Johane 1:1",
			"II Johani 1:1",
			"II Johan 1:1",
			"II Joha 1:1",
			"II Joh 1:1",
			"II. Johane 1:1",
			"II. Johani 1:1",
			"II. Johan 1:1",
			"II. Joha 1:1",
			"II. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sna)", () => {
		assert.equal(p.parse("III Johane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joha 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Joh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sna)", () => {
		const samples = [
			"III Johane 1:1",
			"3 Johani 1:1",
			"3 Johan 1:1",
			"3 Joha 1:1",
			"3 Joh 1:1",
			"3Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sna)", () => {
		assert.equal(p.parse("Johane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joha 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sna)", () => {
		const samples = [
			"Johane 1:1",
			"Johani 1:1",
			"Johan 1:1",
			"Joha 1:1",
			"Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sna)", () => {
		assert.equal(p.parse("Maɓasa Aʋaapostora 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mabasa aVapostori 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mabasa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Maɓasa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Maba 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mab 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sna)", () => {
		const samples = [
			"Maɓasa Aʋaapostora 1:1",
			"Mabasa aVapostori 1:1",
			"Mabasa 1:1",
			"Maɓasa 1:1",
			"Maba 1:1",
			"Mab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sna)", () => {
		assert.equal(p.parse("VaRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ƲaRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("VaRom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("VaRo 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Var 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sna)", () => {
		const samples = [
			"VaRoma 1:1",
			"ƲaRoma 1:1",
			"VaRom 1:1",
			"VaRo 1:1",
			"Rom 1:1",
			"Var 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sna)", () => {
		assert.equal(p.parse("1 Vakorinde 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ƲaKorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 VaKori 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Vakor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Vak 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vakorinde 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ƲaKorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. VaKori 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vakor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vak 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Vakorinde 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I ƲaKorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I VaKori 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Vakor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Vak 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Vakorinde 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. ƲaKorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. VaKori 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Vakor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Vak 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sna)", () => {
		const samples = [
			"1 Vakorinde 1:1",
			"1 ƲaKorinte 1:1",
			"1 VaKori 1:1",
			"1 Vakor 1:1",
			"1 Vak 1:1",
			"1. Vakorinde 1:1",
			"1. ƲaKorinte 1:1",
			"1. VaKori 1:1",
			"1. Vakor 1:1",
			"1. Vak 1:1",
			"I Vakorinde 1:1",
			"I ƲaKorinte 1:1",
			"I VaKori 1:1",
			"I Vakor 1:1",
			"I Vak 1:1",
			"I. Vakorinde 1:1",
			"I. ƲaKorinte 1:1",
			"I. VaKori 1:1",
			"I. Vakor 1:1",
			"I. Vak 1:1",
			"1Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sna)", () => {
		assert.equal(p.parse("2 Vakorinde 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ƲaKorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 VaKori 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Vakor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Vak 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vakorinde 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ƲaKorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. VaKori 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vakor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vak 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Vakorinde 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II ƲaKorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II VaKori 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Vakor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Vak 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Vakorinde 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. ƲaKorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. VaKori 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Vakor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Vak 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sna)", () => {
		const samples = [
			"2 Vakorinde 1:1",
			"2 ƲaKorinte 1:1",
			"2 VaKori 1:1",
			"2 Vakor 1:1",
			"2 Vak 1:1",
			"2. Vakorinde 1:1",
			"2. ƲaKorinte 1:1",
			"2. VaKori 1:1",
			"2. Vakor 1:1",
			"2. Vak 1:1",
			"II Vakorinde 1:1",
			"II ƲaKorinte 1:1",
			"II VaKori 1:1",
			"II Vakor 1:1",
			"II Vak 1:1",
			"II. Vakorinde 1:1",
			"II. ƲaKorinte 1:1",
			"II. VaKori 1:1",
			"II. Vakor 1:1",
			"II. Vak 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sna)", () => {
		assert.equal(p.parse("VaKorose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ƲaKorose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Korose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("VaKoro 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Vako 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sna)", () => {
		const samples = [
			"VaKorose 1:1",
			"ƲaKorose 1:1",
			"Korose 1:1",
			"VaKoro 1:1",
			"Vako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sna)", () => {
		assert.equal(p.parse("Vagaratiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("VaGaratia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ƲaGaratia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("VaGar 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("VaGa 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gar 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Vag 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sna)", () => {
		const samples = [
			"Vagaratiya 1:1",
			"VaGaratia 1:1",
			"ƲaGaratia 1:1",
			"VaGar 1:1",
			"VaGa 1:1",
			"Gar 1:1",
			"Vag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sna)", () => {
		assert.equal(p.parse("VaEfeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ƲaEfeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("VaEfe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efes 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Vaef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sna)", () => {
		const samples = [
			"VaEfeso 1:1",
			"ƲaEfeso 1:1",
			"VaEfe 1:1",
			"Efes 1:1",
			"Vaef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sna)", () => {
		assert.equal(p.parse("VaFiripi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ƲaFiripi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Firip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("VaFir 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("VaFi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sna)", () => {
		const samples = [
			"VaFiripi 1:1",
			"ƲaFiripi 1:1",
			"Firip 1:1",
			"VaFir 1:1",
			"VaFi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sna)", () => {
		assert.equal(p.parse("1 Vatesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ƲaTesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 VaTesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Vates 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Vatesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ƲaTesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. VaTesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Vates 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Vatesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I ƲaTesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I VaTesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Vates 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Vatesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. ƲaTesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. VaTesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Vates 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sna)", () => {
		const samples = [
			"1 Vatesaronika 1:1",
			"1 ƲaTesaronika 1:1",
			"1 VaTesa 1:1",
			"1 Vates 1:1",
			"1. Vatesaronika 1:1",
			"1. ƲaTesaronika 1:1",
			"1. VaTesa 1:1",
			"1. Vates 1:1",
			"I Vatesaronika 1:1",
			"I ƲaTesaronika 1:1",
			"I VaTesa 1:1",
			"I Vates 1:1",
			"I. Vatesaronika 1:1",
			"I. ƲaTesaronika 1:1",
			"I. VaTesa 1:1",
			"I. Vates 1:1",
			"1Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sna)", () => {
		assert.equal(p.parse("2 Vatesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ʋatesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 VaTesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Vates 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Vatesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ʋatesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. VaTesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Vates 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Vatesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Ʋatesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II VaTesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Vates 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Vatesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Ʋatesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. VaTesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Vates 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sna)", () => {
		const samples = [
			"2 Vatesaronika 1:1",
			"2 Ʋatesaronika 1:1",
			"2 VaTesa 1:1",
			"2 Vates 1:1",
			"2. Vatesaronika 1:1",
			"2. Ʋatesaronika 1:1",
			"2. VaTesa 1:1",
			"2. Vates 1:1",
			"II Vatesaronika 1:1",
			"II Ʋatesaronika 1:1",
			"II VaTesa 1:1",
			"II Vates 1:1",
			"II. Vatesaronika 1:1",
			"II. Ʋatesaronika 1:1",
			"II. VaTesa 1:1",
			"II. Vates 1:1",
			"2Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sna)", () => {
		assert.equal(p.parse("1 Timotio 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotio 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timotio 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timotio 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sna)", () => {
		const samples = [
			"1 Timotio 1:1",
			"1 Timoti 1:1",
			"1 Timo 1:1",
			"1 Tim 1:1",
			"1. Timotio 1:1",
			"1. Timoti 1:1",
			"1. Timo 1:1",
			"1. Tim 1:1",
			"I Timotio 1:1",
			"I Timoti 1:1",
			"I Timo 1:1",
			"I Tim 1:1",
			"I. Timotio 1:1",
			"I. Timoti 1:1",
			"I. Timo 1:1",
			"I. Tim 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sna)", () => {
		assert.equal(p.parse("2 Timotio 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotio 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timotio 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timotio 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sna)", () => {
		const samples = [
			"2 Timotio 1:1",
			"2 Timoti 1:1",
			"2 Timo 1:1",
			"2 Tim 1:1",
			"2. Timotio 1:1",
			"2. Timoti 1:1",
			"2. Timo 1:1",
			"2. Tim 1:1",
			"II Timotio 1:1",
			"II Timoti 1:1",
			"II Timo 1:1",
			"II Tim 1:1",
			"II. Timotio 1:1",
			"II. Timoti 1:1",
			"II. Timo 1:1",
			"II. Tim 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sna)", () => {
		assert.equal(p.parse("Titosi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sna)", () => {
		const samples = [
			"Titosi 1:1",
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sna)", () => {
		assert.equal(p.parse("Firemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Firimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Firim 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Firi 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fir 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sna)", () => {
		const samples = [
			"Firemoni 1:1",
			"Firimoni 1:1",
			"Firim 1:1",
			"Firi 1:1",
			"Fir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sna)", () => {
		assert.equal(p.parse("VaHebheru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ƲaHeberu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("VaHeb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("VaHe 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sna)", () => {
		const samples = [
			"VaHebheru 1:1",
			"ƲaHeberu 1:1",
			"VaHeb 1:1",
			"VaHe 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sna)", () => {
		assert.equal(p.parse("Jakobho 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jemusi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jako 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jem 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sna)", () => {
		const samples = [
			"Jakobho 1:1",
			"Jakobo 1:1",
			"Jemusi 1:1",
			"Jakob 1:1",
			"Jako 1:1",
			"Jak 1:1",
			"Jem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sna)", () => {
		assert.equal(p.parse("1 Petirosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petirosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petirosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petirosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sna)", () => {
		const samples = [
			"1 Petirosi 1:1",
			"1 Petro 1:1",
			"1 Pita 1:1",
			"1 Pet 1:1",
			"1. Petirosi 1:1",
			"1. Petro 1:1",
			"1. Pita 1:1",
			"1. Pet 1:1",
			"I Petirosi 1:1",
			"I Petro 1:1",
			"I Pita 1:1",
			"I Pet 1:1",
			"I. Petirosi 1:1",
			"I. Petro 1:1",
			"I. Pita 1:1",
			"I. Pet 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sna)", () => {
		assert.equal(p.parse("2 Petirosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petirosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petirosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petirosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sna)", () => {
		const samples = [
			"2 Petirosi 1:1",
			"2 Petro 1:1",
			"2 Pita 1:1",
			"2 Pet 1:1",
			"2. Petirosi 1:1",
			"2. Petro 1:1",
			"2. Pita 1:1",
			"2. Pet 1:1",
			"II Petirosi 1:1",
			"II Petro 1:1",
			"II Pita 1:1",
			"II Pet 1:1",
			"II. Petirosi 1:1",
			"II. Petro 1:1",
			"II. Pita 1:1",
			"II. Pet 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sna)", () => {
		assert.equal(p.parse("Judhasi 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judasi 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judha 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judh 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sna)", () => {
		const samples = [
			"Judhasi 1:1",
			"Judasi 1:1",
			"Judha 1:1",
			"Judh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (sna)", () => {
		assert.equal(p.parse("Tobhiti 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (sna)", () => {
		const samples = [
			"Tobhiti 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (sna)", () => {
		assert.equal(p.parse("Judhisi 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (sna)", () => {
		const samples = [
			"Judhisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (sna)", () => {
		assert.equal(p.parse("Bharuku 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bha 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (sna)", () => {
		const samples = [
			"Bharuku 1:1",
			"Bha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (sna)", () => {
		assert.equal(p.parse("1 Vanamakabhi 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Vanamakabhi 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Vanamakabhi 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Vanamakabhi 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (sna)", () => {
		const samples = [
			"1 Vanamakabhi 1:1",
			"1. Vanamakabhi 1:1",
			"I Vanamakabhi 1:1",
			"I. Vanamakabhi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (sna)", () => {
		assert.equal(p.parse("2 Vanamakabhi 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Vanamakabhi 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Vanamakabhi 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Vanamakabhi 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (sna)", () => {
		const samples = [
			"2 Vanamakabhi 1:1",
			"2. Vanamakabhi 1:1",
			"II Vanamakabhi 1:1",
			"II. Vanamakabhi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (sna)", () => {
		assert.equal(p.parse("Dhanieri 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danieri 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dhan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dha 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (sna)", () => {
		const samples = [
			"Dhanieri 1:1",
			"Danieri 1:1",
			"Dhan 1:1",
			"Dha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (sna)", () => {
		assert.equal(p.parse("Esita g 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("EsG 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (sna)", () => {
		const samples = [
			"Esita g 1:1",
			"EsG 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (sna)", () => {
		assert.equal(p.parse("Esiteri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Estere 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esteri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esita 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esit 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Este 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (sna)", () => {
		const samples = [
			"Esiteri 1:1",
			"Estere 1:1",
			"Esteri 1:1",
			"Esita 1:1",
			"Esit 1:1",
			"Este 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (sna)", () => {
		assert.equal(p.parse("Dhanierig (PrAzar) 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (sna)", () => {
		const samples = [
			"Dhanierig (PrAzar) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (sna)", () => {
		assert.equal(p.parse("Dhanierig (SgThree) 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (sna)", () => {
		const samples = [
			"Dhanierig (SgThree) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr,1Macc (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr,1Macc (sna)", () => {
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Mak 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Mak 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr,1Macc (sna)", () => {
		const samples = [
			"1 Mak 1:1",
			"1. Mak 1:1",
			"I Mak 1:1",
			"I. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr,2Macc (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr,2Macc (sna)", () => {
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Mak 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Mak 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Mak 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr,2Macc (sna)", () => {
		const samples = [
			"2 Mak 1:1",
			"2. Mak 1:1",
			"II Mak 1:1",
			"II. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal,Mark (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal,Mark (sna)", () => {
		assert.equal(p.parse("Mar 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal,Mark (sna)", () => {
		const samples = [
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude,Jdt (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude,Jdt (sna)", () => {
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude,Jdt (sna)", () => {
		const samples = [
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sna)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Joh - III Johane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Joh – III Johane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Joh — III Johane").osis(), "1John.1-3John.1");
	});
});
