import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sqi.js";

describe("Localized book Gen (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (sqi)", () => {
		assert.equal(p.parse("Zanafilla 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Zan 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (sqi)", () => {
		const samples = [
			"Zanafilla 1:1",
			"Gen 1:1",
			"Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (sqi)", () => {
		assert.equal(p.parse("Eksodi 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Dalja 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Dal 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eks 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (sqi)", () => {
		const samples = [
			"Eksodi 1:1",
			"Dalja 1:1",
			"Exod 1:1",
			"Dal 1:1",
			"Eks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (sqi)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (sqi)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (sqi)", () => {
		assert.equal(p.parse("Levitikët 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levitiku 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (sqi)", () => {
		const samples = [
			"Levitikët 1:1",
			"Levitiku 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (sqi)", () => {
		assert.equal(p.parse("Numrat 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (sqi)", () => {
		const samples = [
			"Numrat 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (sqi)", () => {
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Siraku 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (sqi)", () => {
		const samples = [
			"Sir 1:1",
			"Siraku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (sqi)", () => {
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Urtia 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (sqi)", () => {
		const samples = [
			"Wis 1:1",
			"Urtia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (sqi)", () => {
		assert.equal(p.parse("Vajtimet 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Vaj 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (sqi)", () => {
		const samples = [
			"Vajtimet 1:1",
			"Lam 1:1",
			"Vaj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (sqi)", () => {
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (sqi)", () => {
		const samples = [
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sqi)", () => {
		assert.equal(p.parse("Zbulesa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zbu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zb 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sqi)", () => {
		const samples = [
			"Zbulesa 1:1",
			"Rev 1:1",
			"Zbu 1:1",
			"Zb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (sqi)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (sqi)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (sqi)", () => {
		assert.equal(p.parse("Ligji i Përtërirë 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ligji i përtërirë 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("LiP 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (sqi)", () => {
		const samples = [
			"Ligji i Përtërirë 1:1",
			"Ligji i përtërirë 1:1",
			"Deut 1:1",
			"LiP 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (sqi)", () => {
		assert.equal(p.parse("Jozueu 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joz 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jozuehu 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (sqi)", () => {
		const samples = [
			"Jozueu 1:1",
			"Josh 1:1",
			"Joz 1:1",
			"Jozuehu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (sqi)", () => {
		assert.equal(p.parse("Gjyqtarët 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Gjy 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (sqi)", () => {
		const samples = [
			"Gjyqtarët 1:1",
			"Judg 1:1",
			"Gjy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (sqi)", () => {
		assert.equal(p.parse("Ruthi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruta 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (sqi)", () => {
		const samples = [
			"Ruthi 1:1",
			"Ruth 1:1",
			"Ruta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (sqi)", () => {
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Ezra 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (sqi)", () => {
		const samples = [
			"1Esd 1:1",
			"1 Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (sqi)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (sqi)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (sqi)", () => {
		assert.equal(p.parse("Jesaja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (sqi)", () => {
		const samples = [
			"Jesaja 1:1",
			"Isaia 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (sqi)", () => {
		assert.equal(p.parse("1 i Samuelit 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 i. Samuelit 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 e Samuelit 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 e. Samuelit 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuelit 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelit 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (sqi)", () => {
		const samples = [
			"1 i Samuelit 1:1",
			"1 i. Samuelit 1:1",
			"1 e Samuelit 1:1",
			"1 e. Samuelit 1:1",
			"1 Samuelit 1:1",
			"1. Samuelit 1:1",
			"1 Sam 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (sqi)", () => {
		assert.equal(p.parse("2 i Samuelit 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 i. Samuelit 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 e Samuelit 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 e. Samuelit 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuelit 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelit 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (sqi)", () => {
		const samples = [
			"2 i Samuelit 1:1",
			"2 i. Samuelit 1:1",
			"2 e Samuelit 1:1",
			"2 e. Samuelit 1:1",
			"2 Samuelit 1:1",
			"2. Samuelit 1:1",
			"2 Sam 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (sqi)", () => {
		assert.equal(p.parse("1 i Mbretërve 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 i. Mbretërve 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 e Mbretërve 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 e. Mbretërve 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Mbretërve 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mbretërve 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 i Mbretërve 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 i. Mbretërve 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 e Mbretërve 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 e. Mbretërve 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Mbretërve 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Mbretërve 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Mb 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (sqi)", () => {
		const samples = [
			"1 i Mbretërve 1:1",
			"1 i. Mbretërve 1:1",
			"1 e Mbretërve 1:1",
			"1 e. Mbretërve 1:1",
			"1 Mbretërve 1:1",
			"1. Mbretërve 1:1",
			"3 i Mbretërve 1:1",
			"3 i. Mbretërve 1:1",
			"3 e Mbretërve 1:1",
			"3 e. Mbretërve 1:1",
			"3 Mbretërve 1:1",
			"3. Mbretërve 1:1",
			"1 Mb 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (sqi)", () => {
		assert.equal(p.parse("4 i Mbretërve 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 i. Mbretërve 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 e Mbretërve 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 e. Mbretërve 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Mbretërve 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Mbretërve 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 i Mbretërve 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 i. Mbretërve 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 e Mbretërve 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 e. Mbretërve 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Mbretërve 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mbretërve 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Mb 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (sqi)", () => {
		const samples = [
			"4 i Mbretërve 1:1",
			"4 i. Mbretërve 1:1",
			"4 e Mbretërve 1:1",
			"4 e. Mbretërve 1:1",
			"4 Mbretërve 1:1",
			"4. Mbretërve 1:1",
			"2 i Mbretërve 1:1",
			"2 i. Mbretërve 1:1",
			"2 e Mbretërve 1:1",
			"2 e. Mbretërve 1:1",
			"2 Mbretërve 1:1",
			"2. Mbretërve 1:1",
			"2 Mb 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (sqi)", () => {
		assert.equal(p.parse("1 i Kronikave 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 i Kronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 i. Kronikave 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 i. Kronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 e Kronikave 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 e Kronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 e. Kronikave 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 e. Kronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kronikave 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronikave 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (sqi)", () => {
		const samples = [
			"1 i Kronikave 1:1",
			"1 i Kronika 1:1",
			"1 i. Kronikave 1:1",
			"1 i. Kronika 1:1",
			"1 e Kronikave 1:1",
			"1 e Kronika 1:1",
			"1 e. Kronikave 1:1",
			"1 e. Kronika 1:1",
			"1 Kronikave 1:1",
			"1 Kronika 1:1",
			"1. Kronikave 1:1",
			"1. Kronika 1:1",
			"1 Kr 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (sqi)", () => {
		assert.equal(p.parse("2 i Kronikave 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 i Kronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 i. Kronikave 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 i. Kronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 e Kronikave 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 e Kronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 e. Kronikave 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 e. Kronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kronikave 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronikave 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (sqi)", () => {
		const samples = [
			"2 i Kronikave 1:1",
			"2 i Kronika 1:1",
			"2 i. Kronikave 1:1",
			"2 i. Kronika 1:1",
			"2 e Kronikave 1:1",
			"2 e Kronika 1:1",
			"2 e. Kronikave 1:1",
			"2 e. Kronika 1:1",
			"2 Kronikave 1:1",
			"2 Kronika 1:1",
			"2. Kronikave 1:1",
			"2. Kronika 1:1",
			"2 Kr 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (sqi)", () => {
		assert.equal(p.parse("Esdra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (sqi)", () => {
		const samples = [
			"Esdra 1:1",
			"Ezra 1:1",
			"Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (sqi)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (sqi)", () => {
		const samples = [
			"Nehemia 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (sqi)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Estera (Gr) 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (sqi)", () => {
		const samples = [
			"GkEsth 1:1",
			"Estera (Gr) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (sqi)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Estera 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (sqi)", () => {
		const samples = [
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
			"Estera 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (sqi)", () => {
		assert.equal(p.parse("Hiobi 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jobi 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (sqi)", () => {
		const samples = [
			"Hiobi 1:1",
			"Jobi 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (sqi)", () => {
		assert.equal(p.parse("Libri i Psalmeve 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmet 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (sqi)", () => {
		const samples = [
			"Libri i Psalmeve 1:1",
			"Psalmet 1:1",
			"Psalmi 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (sqi)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (sqi)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (sqi)", () => {
		assert.equal(p.parse("Fjalët e urta 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (sqi)", () => {
		const samples = [
			"Fjalët e urta 1:1",
			"Prov 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (sqi)", () => {
		assert.equal(p.parse("Predikuesi 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pred 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kuvendari 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (sqi)", () => {
		const samples = [
			"Predikuesi 1:1",
			"Eccl 1:1",
			"Pred 1:1",
			"Kuvendari 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (sqi)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (sqi)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (sqi)", () => {
		assert.equal(p.parse("Kantiku i Kantikëve 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kant 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kënga e këngëve 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (sqi)", () => {
		const samples = [
			"Kantiku i Kantikëve 1:1",
			"Kant 1:1",
			"Song 1:1",
			"Kënga e këngëve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (sqi)", () => {
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (sqi)", () => {
		const samples = [
			"Jeremia 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (sqi)", () => {
		assert.equal(p.parse("Ezekieli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (sqi)", () => {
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
describe("Localized book Dan (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (sqi)", () => {
		assert.equal(p.parse("Danieli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (sqi)", () => {
		const samples = [
			"Danieli 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (sqi)", () => {
		assert.equal(p.parse("Osea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Os 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (sqi)", () => {
		const samples = [
			"Osea 1:1",
			"Hos 1:1",
			"Os 1:1",
			"Hosea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (sqi)", () => {
		assert.equal(p.parse("Joeli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (sqi)", () => {
		const samples = [
			"Joeli 1:1",
			"Joel 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (sqi)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (sqi)", () => {
		const samples = [
			"Amosi 1:1",
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (sqi)", () => {
		assert.equal(p.parse("Abdia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (sqi)", () => {
		const samples = [
			"Abdia 1:1",
			"Obad 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (sqi)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonai 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (sqi)", () => {
		const samples = [
			"Jonah 1:1",
			"Jona 1:1",
			"Jon 1:1",
			"Jonai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (sqi)", () => {
		assert.equal(p.parse("Mikea 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mik 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (sqi)", () => {
		const samples = [
			"Mikea 1:1",
			"Mic 1:1",
			"Mik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (sqi)", () => {
		assert.equal(p.parse("Nahumi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naumi 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (sqi)", () => {
		const samples = [
			"Nahumi 1:1",
			"Nah 1:1",
			"Naumi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (sqi)", () => {
		assert.equal(p.parse("Habakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (sqi)", () => {
		const samples = [
			"Habakuku 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (sqi)", () => {
		assert.equal(p.parse("Sofonia 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (sqi)", () => {
		const samples = [
			"Sofonia 1:1",
			"Zeph 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (sqi)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (sqi)", () => {
		const samples = [
			"Hagai 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (sqi)", () => {
		assert.equal(p.parse("Zakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (sqi)", () => {
		const samples = [
			"Zakaria 1:1",
			"Zech 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (sqi)", () => {
		assert.equal(p.parse("Malakia 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (sqi)", () => {
		const samples = [
			"Malakia 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sqi)", () => {
		assert.equal(p.parse("Ungjilli i Mateut 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sqi)", () => {
		const samples = [
			"Ungjilli i Mateut 1:1",
			"Mateu 1:1",
			"Matt 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sqi)", () => {
		assert.equal(p.parse("Ungjilli i Markut 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sqi)", () => {
		const samples = [
			"Ungjilli i Markut 1:1",
			"Marku 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sqi)", () => {
		assert.equal(p.parse("Ungjilli i Lukës 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lluka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Llu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sqi)", () => {
		const samples = [
			"Ungjilli i Lukës 1:1",
			"Lluka 1:1",
			"Luka 1:1",
			"Luke 1:1",
			"Llu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sqi)", () => {
		assert.equal(p.parse("1 i Gjonit 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 i. Gjonit 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 e Gjonit 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 e. Gjonit 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Gjonit 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Gjonit 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Gj 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sqi)", () => {
		const samples = [
			"1 i Gjonit 1:1",
			"1 i. Gjonit 1:1",
			"1 e Gjonit 1:1",
			"1 e. Gjonit 1:1",
			"1 Gjonit 1:1",
			"1. Gjonit 1:1",
			"1John 1:1",
			"1 Gj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sqi)", () => {
		assert.equal(p.parse("2 i Gjonit 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 i. Gjonit 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 e Gjonit 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 e. Gjonit 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Gjonit 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Gjonit 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Gj 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sqi)", () => {
		const samples = [
			"2 i Gjonit 1:1",
			"2 i. Gjonit 1:1",
			"2 e Gjonit 1:1",
			"2 e. Gjonit 1:1",
			"2 Gjonit 1:1",
			"2. Gjonit 1:1",
			"2John 1:1",
			"2 Gj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sqi)", () => {
		assert.equal(p.parse("3 i Gjonit 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 i. Gjonit 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 e Gjonit 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 e. Gjonit 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Gjonit 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Gjonit 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Gj 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sqi)", () => {
		const samples = [
			"3 i Gjonit 1:1",
			"3 i. Gjonit 1:1",
			"3 e Gjonit 1:1",
			"3 e. Gjonit 1:1",
			"3 Gjonit 1:1",
			"3. Gjonit 1:1",
			"3John 1:1",
			"3 Gj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sqi)", () => {
		assert.equal(p.parse("Ungjilli i Gjonit 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Gjoni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Gjo 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sqi)", () => {
		const samples = [
			"Ungjilli i Gjonit 1:1",
			"Gjoni 1:1",
			"John 1:1",
			"Gjo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sqi)", () => {
		assert.equal(p.parse("Veprat e Apostujve 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Veprat e apostujve 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Veprat 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Vep 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sqi)", () => {
		const samples = [
			"Veprat e Apostujve 1:1",
			"Veprat e apostujve 1:1",
			"Veprat 1:1",
			"Acts 1:1",
			"Vep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sqi)", () => {
		assert.equal(p.parse("Romakëve 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sqi)", () => {
		const samples = [
			"Romakëve 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sqi)", () => {
		assert.equal(p.parse("1 i Korintasve 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 i Koritasve 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 i. Korintasve 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 i. Koritasve 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 e Korintasve 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 e Koritasve 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 e. Korintasve 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 e. Koritasve 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintasve 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Koritasve 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintasve 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koritasve 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sqi)", () => {
		const samples = [
			"1 i Korintasve 1:1",
			"1 i Koritasve 1:1",
			"1 i. Korintasve 1:1",
			"1 i. Koritasve 1:1",
			"1 e Korintasve 1:1",
			"1 e Koritasve 1:1",
			"1 e. Korintasve 1:1",
			"1 e. Koritasve 1:1",
			"1 Korintasve 1:1",
			"1 Koritasve 1:1",
			"1. Korintasve 1:1",
			"1. Koritasve 1:1",
			"1 Kor 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sqi)", () => {
		assert.equal(p.parse("2 i Korintasve 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 i Koritasve 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 i. Korintasve 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 i. Koritasve 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 e Korintasve 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 e Koritasve 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 e. Korintasve 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 e. Koritasve 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintasve 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Koritasve 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintasve 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koritasve 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sqi)", () => {
		const samples = [
			"2 i Korintasve 1:1",
			"2 i Koritasve 1:1",
			"2 i. Korintasve 1:1",
			"2 i. Koritasve 1:1",
			"2 e Korintasve 1:1",
			"2 e Koritasve 1:1",
			"2 e. Korintasve 1:1",
			"2 e. Koritasve 1:1",
			"2 Korintasve 1:1",
			"2 Koritasve 1:1",
			"2. Korintasve 1:1",
			"2. Koritasve 1:1",
			"2 Kor 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sqi)", () => {
		assert.equal(p.parse("Galatasve 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sqi)", () => {
		const samples = [
			"Galatasve 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sqi)", () => {
		assert.equal(p.parse("Efesianëve 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sqi)", () => {
		const samples = [
			"Efesianëve 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sqi)", () => {
		assert.equal(p.parse("Filipianëve 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sqi)", () => {
		const samples = [
			"Filipianëve 1:1",
			"Phil 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sqi)", () => {
		assert.equal(p.parse("Kolosianëve 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sqi)", () => {
		const samples = [
			"Kolosianëve 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sqi)", () => {
		assert.equal(p.parse("1 i Thesalonikasve 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 i Selanikasve 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 i. Thesalonikasve 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 i. Selanikasve 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 e Thesalonikasve 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 e Selanikasve 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 e. Thesalonikasve 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 e. Selanikasve 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thesalonikasve 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Selanikasve 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thesalonikasve 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Selanikasve 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Th 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sqi)", () => {
		const samples = [
			"1 i Thesalonikasve 1:1",
			"1 i Selanikasve 1:1",
			"1 i. Thesalonikasve 1:1",
			"1 i. Selanikasve 1:1",
			"1 e Thesalonikasve 1:1",
			"1 e Selanikasve 1:1",
			"1 e. Thesalonikasve 1:1",
			"1 e. Selanikasve 1:1",
			"1 Thesalonikasve 1:1",
			"1 Selanikasve 1:1",
			"1. Thesalonikasve 1:1",
			"1. Selanikasve 1:1",
			"1Thess 1:1",
			"1 Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sqi)", () => {
		assert.equal(p.parse("2 i Thesalonikasve 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 i Selanikasve 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 i. Thesalonikasve 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 i. Selanikasve 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 e Thesalonikasve 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 e Selanikasve 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 e. Thesalonikasve 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 e. Selanikasve 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thesalonikasve 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Selanikasve 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thesalonikasve 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Selanikasve 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Th 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sqi)", () => {
		const samples = [
			"2 i Thesalonikasve 1:1",
			"2 i Selanikasve 1:1",
			"2 i. Thesalonikasve 1:1",
			"2 i. Selanikasve 1:1",
			"2 e Thesalonikasve 1:1",
			"2 e Selanikasve 1:1",
			"2 e. Thesalonikasve 1:1",
			"2 e. Selanikasve 1:1",
			"2 Thesalonikasve 1:1",
			"2 Selanikasve 1:1",
			"2. Thesalonikasve 1:1",
			"2. Selanikasve 1:1",
			"2Thess 1:1",
			"2 Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sqi)", () => {
		assert.equal(p.parse("1 i Timoteut 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 i. Timoteut 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 e Timoteut 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 e. Timoteut 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteut 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteut 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sqi)", () => {
		const samples = [
			"1 i Timoteut 1:1",
			"1 i. Timoteut 1:1",
			"1 e Timoteut 1:1",
			"1 e. Timoteut 1:1",
			"1 Timoteut 1:1",
			"1. Timoteut 1:1",
			"1 Tim 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sqi)", () => {
		assert.equal(p.parse("2 i Timoteut 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 i. Timoteut 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 e Timoteut 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 e. Timoteut 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteut 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteut 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sqi)", () => {
		const samples = [
			"2 i Timoteut 1:1",
			"2 i. Timoteut 1:1",
			"2 e Timoteut 1:1",
			"2 e. Timoteut 1:1",
			"2 Timoteut 1:1",
			"2. Timoteut 1:1",
			"2 Tim 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sqi)", () => {
		assert.equal(p.parse("Titit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sqi)", () => {
		const samples = [
			"Titit 1:1",
			"Titus 1:1",
			"Titi 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sqi)", () => {
		assert.equal(p.parse("Filemonit 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sqi)", () => {
		const samples = [
			"Filemonit 1:1",
			"Filem 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sqi)", () => {
		assert.equal(p.parse("Hebrenjve 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sqi)", () => {
		const samples = [
			"Hebrenjve 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sqi)", () => {
		assert.equal(p.parse("Jakobit 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakobi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sqi)", () => {
		const samples = [
			"Jakobit 1:1",
			"Jakobi 1:1",
			"Jak 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sqi)", () => {
		assert.equal(p.parse("1 i Pjetrit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 i. Pjetrit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 e Pjetrit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 e. Pjetrit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pjetrit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pjetrit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pje 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pj 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sqi)", () => {
		const samples = [
			"1 i Pjetrit 1:1",
			"1 i. Pjetrit 1:1",
			"1 e Pjetrit 1:1",
			"1 e. Pjetrit 1:1",
			"1 Pjetrit 1:1",
			"1. Pjetrit 1:1",
			"1 Pje 1:1",
			"1 Pj 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sqi)", () => {
		assert.equal(p.parse("2 i Pjetrit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 i. Pjetrit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 e Pjetrit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 e. Pjetrit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pjetrit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pjetrit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pje 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pj 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sqi)", () => {
		const samples = [
			"2 i Pjetrit 1:1",
			"2 i. Pjetrit 1:1",
			"2 e Pjetrit 1:1",
			"2 e. Pjetrit 1:1",
			"2 Pjetrit 1:1",
			"2. Pjetrit 1:1",
			"2 Pje 1:1",
			"2 Pj 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sqi)", () => {
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sqi)", () => {
		const samples = [
			"Juda 1:1",
			"Jude 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (sqi)", () => {
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobia 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (sqi)", () => {
		const samples = [
			"Tob 1:1",
			"Tobia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (sqi)", () => {
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Judita 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (sqi)", () => {
		const samples = [
			"Jdt 1:1",
			"Judita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (sqi)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruku 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (sqi)", () => {
		const samples = [
			"Bar 1:1",
			"Baruku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (sqi)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (sqi)", () => {
		const samples = [
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (sqi)", () => {
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Makabenjve 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (sqi)", () => {
		const samples = [
			"2Macc 1:1",
			"2 Makabenjve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (sqi)", () => {
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Makabenjve 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (sqi)", () => {
		const samples = [
			"3Macc 1:1",
			"3 Makabenjve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (sqi)", () => {
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (sqi)", () => {
		const samples = [
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (sqi)", () => {
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Makabenjve 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (sqi)", () => {
		const samples = [
			"1Macc 1:1",
			"1 Makabenjve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (sqi)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (sqi)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (sqi)", () => {
		assert.equal(p.parse("Exod 1:1 verse 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (sqi)", () => {
		assert.equal(p.parse("Exod 1:1 and 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 and 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (sqi)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (sqi)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (sqi)", () => {
		assert.deepEqual(p.parse("Lev 1 (ALB)").osis_and_translations(), [["Lev.1","ALB"]]);
	});
});
describe("Parser helper should handle book ranges (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sqi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 i Gjonit - 3 i Gjonit").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 i Gjonit – 3 i Gjonit").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 i Gjonit — 3 i Gjonit").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (sqi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (sqi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
