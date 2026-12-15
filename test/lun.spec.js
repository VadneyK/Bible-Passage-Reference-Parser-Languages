import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lun.js";

describe("Localized book Gen (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lun)", () => {
		assert.equal(p.parse("Kutachika 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genese 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kutach 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lun)", () => {
		const samples = [
			"Kutachika 1:1",
			"Genese 1:1",
			"Kutach 1:1",
			"Gen. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lun)", () => {
		assert.equal(p.parse("Kwidika 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exoda 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ex. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kwi 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lun)", () => {
		const samples = [
			"Kwidika 1:1",
			"Exoda 1:1",
			"Ex. 1:1",
			"Kwi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (lun)", () => {
		assert.equal(p.parse("Livitike 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Alevi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Liv. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (lun)", () => {
		const samples = [
			"Livitike 1:1",
			"Alevi 1:1",
			"Liv. 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (lun)", () => {
		assert.equal(p.parse("Kuchinda 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numere 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kuch 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (lun)", () => {
		const samples = [
			"Kuchinda 1:1",
			"Numere 1:1",
			"Kuch 1:1",
			"Num. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (lun)", () => {
		assert.equal(p.parse("Malilo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mukeŋa 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mali. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (lun)", () => {
		const samples = [
			"Malilo 1:1",
			"Mukeŋa 1:1",
			"Mali. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lun)", () => {
		assert.equal(p.parse("Chimwekeshu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Sinulo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Chim 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Sin. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lun)", () => {
		const samples = [
			"Chimwekeshu 1:1",
			"Sinulo 1:1",
			"Chim 1:1",
			"Sin. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lun)", () => {
		assert.equal(p.parse("Deuteronoma 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kuhituluka 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kuhit 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lun)", () => {
		const samples = [
			"Deuteronoma 1:1",
			"Kuhituluka 1:1",
			"Deut. 1:1",
			"Kuhit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (lun)", () => {
		assert.equal(p.parse("Yoshuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yosh 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (lun)", () => {
		const samples = [
			"Yoshuwa 1:1",
			"Joshua 1:1",
			"Josh. 1:1",
			"Yosh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (lun)", () => {
		assert.equal(p.parse("Ansompeshi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Baatuli 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ansomp 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Baat. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (lun)", () => {
		const samples = [
			"Ansompeshi 1:1",
			"Baatuli 1:1",
			"Ansomp 1:1",
			"Baat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lun)", () => {
		assert.equal(p.parse("Luti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruti 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lun)", () => {
		const samples = [
			"Luti 1:1",
			"Ruti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (lun)", () => {
		assert.equal(p.parse("Isaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (lun)", () => {
		const samples = [
			"Isaya 1:1",
			"Is. 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (lun)", () => {
		assert.equal(p.parse("1 Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (lun)", () => {
		const samples = [
			"1 Samuele 1:1",
			"1 Samweli 1:1",
			"1 Sam. 1:1",
			"1 Sam 1:1",
			"1. Samuele 1:1",
			"1. Samweli 1:1",
			"1. Sam. 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (lun)", () => {
		assert.equal(p.parse("2 Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (lun)", () => {
		const samples = [
			"2 Samuele 1:1",
			"2 Samweli 1:1",
			"2 Sam. 1:1",
			"2 Sam 1:1",
			"2. Samuele 1:1",
			"2. Samweli 1:1",
			"2. Sam. 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (lun)", () => {
		assert.equal(p.parse("1 Anyanta 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Malena 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Anya 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Mal. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Anyanta 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Malena 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Anya 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mal. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (lun)", () => {
		const samples = [
			"1 Anyanta 1:1",
			"1 Malena 1:1",
			"1 Anya 1:1",
			"1 Mal. 1:1",
			"1. Anyanta 1:1",
			"1. Malena 1:1",
			"1. Anya 1:1",
			"1. Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (lun)", () => {
		assert.equal(p.parse("2 Anyanta 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Malena 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Anya 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Mal. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Anyanta 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Malena 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Anya 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mal. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (lun)", () => {
		const samples = [
			"2 Anyanta 1:1",
			"2 Malena 1:1",
			"2 Anya 1:1",
			"2 Mal. 1:1",
			"2. Anyanta 1:1",
			"2. Malena 1:1",
			"2. Anya 1:1",
			"2. Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (lun)", () => {
		assert.equal(p.parse("1 Kushindulula 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Makolonika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Makol. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kush 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kushindulula 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Makolonika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Makol. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kush 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (lun)", () => {
		const samples = [
			"1 Kushindulula 1:1",
			"1 Makolonika 1:1",
			"1 Makol. 1:1",
			"1 Kush 1:1",
			"1. Kushindulula 1:1",
			"1. Makolonika 1:1",
			"1. Makol. 1:1",
			"1. Kush 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (lun)", () => {
		assert.equal(p.parse("2 Kushindulula 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Makolonika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Makol. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kush 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kushindulula 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Makolonika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Makol. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kush 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (lun)", () => {
		const samples = [
			"2 Kushindulula 1:1",
			"2 Makolonika 1:1",
			"2 Makol. 1:1",
			"2 Kush 1:1",
			"2. Kushindulula 1:1",
			"2. Makolonika 1:1",
			"2. Makol. 1:1",
			"2. Kush 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (lun)", () => {
		assert.equal(p.parse("Ezera 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezi. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (lun)", () => {
		const samples = [
			"Ezera 1:1",
			"Ezira 1:1",
			"Ezi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (lun)", () => {
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (lun)", () => {
		const samples = [
			"Nehemiya 1:1",
			"Nehemia 1:1",
			"Neh. 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (lun)", () => {
		assert.equal(p.parse("Estere 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esita 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (lun)", () => {
		const samples = [
			"Estere 1:1",
			"Esita 1:1",
			"Est. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (lun)", () => {
		assert.equal(p.parse("Jobo 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yoba 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (lun)", () => {
		const samples = [
			"Jobo 1:1",
			"Yoba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (lun)", () => {
		assert.equal(p.parse("Lisamu 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Masamu 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Samu 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Mas 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (lun)", () => {
		const samples = [
			"Lisamu 1:1",
			"Masamu 1:1",
			"Samu 1:1",
			"Mas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (lun)", () => {
		assert.equal(p.parse("Liproverbia 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Liprov. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Yishimu 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Yish 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (lun)", () => {
		const samples = [
			"Liproverbia 1:1",
			"Liprov. 1:1",
			"Yishimu 1:1",
			"Yish 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (lun)", () => {
		assert.equal(p.parse("Mukwakutaŋisha 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Muekelesia 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Muek. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mukwa 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (lun)", () => {
		const samples = [
			"Mukwakutaŋisha 1:1",
			"Muekelesia 1:1",
			"Muek. 1:1",
			"Mukwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (lun)", () => {
		assert.equal(p.parse("Pina ya Lipina 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kamina 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Pina. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kam 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (lun)", () => {
		const samples = [
			"Pina ya Lipina 1:1",
			"Kamina 1:1",
			"Pina. 1:1",
			"Kam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (lun)", () => {
		assert.equal(p.parse("Yeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (lun)", () => {
		const samples = [
			"Yeremiya 1:1",
			"Jeremia 1:1",
			"Jer. 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (lun)", () => {
		assert.equal(p.parse("Ezekiele 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekeli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (lun)", () => {
		const samples = [
			"Ezekiele 1:1",
			"Ezekeli 1:1",
			"Ezek. 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (lun)", () => {
		assert.equal(p.parse("Daniele 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danyeli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (lun)", () => {
		const samples = [
			"Daniele 1:1",
			"Danyeli 1:1",
			"Dan. 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (lun)", () => {
		assert.equal(p.parse("Hoseya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (lun)", () => {
		const samples = [
			"Hoseya 1:1",
			"Hosea 1:1",
			"Hos. 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (lun)", () => {
		assert.equal(p.parse("Yoweli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joele 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joe. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (lun)", () => {
		const samples = [
			"Yoweli 1:1",
			"Joele 1:1",
			"Joe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (lun)", () => {
		assert.equal(p.parse("Amosa 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (lun)", () => {
		const samples = [
			"Amosa 1:1",
			"Amosi 1:1",
			"Am. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (lun)", () => {
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (lun)", () => {
		const samples = [
			"Obadiya 1:1",
			"Obadia 1:1",
			"Obad. 1:1",
			"Obad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (lun)", () => {
		assert.equal(p.parse("Jonasi 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (lun)", () => {
		const samples = [
			"Jonasi 1:1",
			"Jon. 1:1",
			"Yona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (lun)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (lun)", () => {
		const samples = [
			"Mika 1:1",
			"Mi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (lun)", () => {
		assert.equal(p.parse("Nahumi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nehumi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (lun)", () => {
		const samples = [
			"Nahumi 1:1",
			"Nehumi 1:1",
			"Nah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (lun)", () => {
		assert.equal(p.parse("Habakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (lun)", () => {
		const samples = [
			"Habakuki 1:1",
			"Hab. 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (lun)", () => {
		assert.equal(p.parse("Zefwaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (lun)", () => {
		const samples = [
			"Zefwaniya 1:1",
			"Zefania 1:1",
			"Zef. 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (lun)", () => {
		assert.equal(p.parse("Hagayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (lun)", () => {
		const samples = [
			"Hagayi 1:1",
			"Hagai 1:1",
			"Hag. 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (lun)", () => {
		assert.equal(p.parse("Zekariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (lun)", () => {
		const samples = [
			"Zekariya 1:1",
			"Zakaria 1:1",
			"Zak. 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (lun)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (lun)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal. 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lun)", () => {
		assert.equal(p.parse("Matewu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lun)", () => {
		const samples = [
			"Matewu 1:1",
			"Mateu 1:1",
			"Mat. 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lun)", () => {
		assert.equal(p.parse("Mareka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mare. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lun)", () => {
		const samples = [
			"Mareka 1:1",
			"Mare. 1:1",
			"Maku 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lun)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lun)", () => {
		const samples = [
			"Luka 1:1",
			"Lu. 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lun)", () => {
		assert.equal(p.parse("1 Yowanu 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joa. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yow 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yowanu 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joa. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yow 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lun)", () => {
		const samples = [
			"1 Yowanu 1:1",
			"1 Joani 1:1",
			"1 Joa. 1:1",
			"1 Yow 1:1",
			"1. Yowanu 1:1",
			"1. Joani 1:1",
			"1. Joa. 1:1",
			"1. Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lun)", () => {
		assert.equal(p.parse("2 Yowanu 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joa. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yow 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yowanu 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joa. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yow 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lun)", () => {
		const samples = [
			"2 Yowanu 1:1",
			"2 Joani 1:1",
			"2 Joa. 1:1",
			"2 Yow 1:1",
			"2. Yowanu 1:1",
			"2. Joani 1:1",
			"2. Joa. 1:1",
			"2. Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lun)", () => {
		assert.equal(p.parse("3 Yowanu 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joa. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yow 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yowanu 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joa. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yow 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lun)", () => {
		const samples = [
			"3 Yowanu 1:1",
			"3 Joani 1:1",
			"3 Joa. 1:1",
			"3 Yow 1:1",
			"3. Yowanu 1:1",
			"3. Joani 1:1",
			"3. Joa. 1:1",
			"3. Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lun)", () => {
		assert.equal(p.parse("Yowanu 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joa. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yow 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lun)", () => {
		const samples = [
			"Yowanu 1:1",
			"Joani 1:1",
			"Joa. 1:1",
			"Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lun)", () => {
		assert.equal(p.parse("Likezo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Yililu 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Lik. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Yil 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lun)", () => {
		const samples = [
			"Likezo 1:1",
			"Yililu 1:1",
			"Lik. 1:1",
			"Yil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lun)", () => {
		assert.equal(p.parse("Maroma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("aRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Maro. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lun)", () => {
		const samples = [
			"Maroma 1:1",
			"aRoma 1:1",
			"Maro. 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lun)", () => {
		assert.equal(p.parse("1 Makorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Akorinda 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Makor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Makorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akorinda 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Makor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lun)", () => {
		const samples = [
			"1 Makorinte 1:1",
			"1 Akorinda 1:1",
			"1 Makor. 1:1",
			"1 Kor 1:1",
			"1. Makorinte 1:1",
			"1. Akorinda 1:1",
			"1. Makor. 1:1",
			"1. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lun)", () => {
		assert.equal(p.parse("2 Makorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Akorinda 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Makor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Makorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akorinda 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Makor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lun)", () => {
		const samples = [
			"2 Makorinte 1:1",
			"2 Akorinda 1:1",
			"2 Makor. 1:1",
			"2 Kor 1:1",
			"2. Makorinte 1:1",
			"2. Akorinda 1:1",
			"2. Makor. 1:1",
			"2. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lun)", () => {
		assert.equal(p.parse("Makolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("aKolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Makolo. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lun)", () => {
		const samples = [
			"Makolose 1:1",
			"aKolose 1:1",
			"Makolo. 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lun)", () => {
		assert.equal(p.parse("Magalata 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Aŋalija 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Magal. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ŋal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lun)", () => {
		const samples = [
			"Magalata 1:1",
			"Aŋalija 1:1",
			"Magal. 1:1",
			"Ŋal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lun)", () => {
		assert.equal(p.parse("Efwesesa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Maefese 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Maef. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efw 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lun)", () => {
		const samples = [
			"Efwesesa 1:1",
			"Maefese 1:1",
			"Maef. 1:1",
			"Efw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lun)", () => {
		assert.equal(p.parse("Afwilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Mafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Mafil. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fwi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lun)", () => {
		const samples = [
			"Afwilipi 1:1",
			"Mafilipi 1:1",
			"Mafil. 1:1",
			"Fwi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lun)", () => {
		assert.equal(p.parse("1 Matesalinika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Mates. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Matesalinika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Mates. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lun)", () => {
		const samples = [
			"1 Matesalinika 1:1",
			"1 Atesalonika 1:1",
			"1 Mates. 1:1",
			"1 Tes 1:1",
			"1. Matesalinika 1:1",
			"1. Atesalonika 1:1",
			"1. Mates. 1:1",
			"1. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lun)", () => {
		assert.equal(p.parse("2 Matesalinika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Mates. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Matesalinika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Mates. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lun)", () => {
		const samples = [
			"2 Matesalinika 1:1",
			"2 Atesalonika 1:1",
			"2 Mates. 1:1",
			"2 Tes 1:1",
			"2. Matesalinika 1:1",
			"2. Atesalonika 1:1",
			"2. Mates. 1:1",
			"2. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lun)", () => {
		assert.equal(p.parse("1 Timotewu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotea 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotewu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotea 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lun)", () => {
		const samples = [
			"1 Timotewu 1:1",
			"1 Timotea 1:1",
			"1 Tim. 1:1",
			"1 Tim 1:1",
			"1. Timotewu 1:1",
			"1. Timotea 1:1",
			"1. Tim. 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lun)", () => {
		assert.equal(p.parse("2 Timotewu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotea 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotewu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotea 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lun)", () => {
		const samples = [
			"2 Timotewu 1:1",
			"2 Timotea 1:1",
			"2 Tim. 1:1",
			"2 Tim 1:1",
			"2. Timotewu 1:1",
			"2. Timotea 1:1",
			"2. Tim. 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lun)", () => {
		assert.equal(p.parse("Titusa 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lun)", () => {
		const samples = [
			"Titusa 1:1",
			"Tite 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lun)", () => {
		assert.equal(p.parse("Fwilemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fwile 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lun)", () => {
		const samples = [
			"Fwilemoni 1:1",
			"Filemoni 1:1",
			"Fwile 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lun)", () => {
		assert.equal(p.parse("Maheberu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Aheberu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Maheb. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lun)", () => {
		const samples = [
			"Maheberu 1:1",
			"Aheberu 1:1",
			"Maheb. 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lun)", () => {
		assert.equal(p.parse("Jakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakoba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lun)", () => {
		const samples = [
			"Jakobo 1:1",
			"Yakoba 1:1",
			"Jak. 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lun)", () => {
		assert.equal(p.parse("1 Pitrosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petulu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pit. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pitrosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petulu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pit. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lun)", () => {
		const samples = [
			"1 Pitrosi 1:1",
			"1 Petulu 1:1",
			"1 Pit. 1:1",
			"1 Pet 1:1",
			"1. Pitrosi 1:1",
			"1. Petulu 1:1",
			"1. Pit. 1:1",
			"1. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lun)", () => {
		assert.equal(p.parse("2 Pitrosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petulu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pit. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pitrosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petulu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pit. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lun)", () => {
		const samples = [
			"2 Pitrosi 1:1",
			"2 Petulu 1:1",
			"2 Pit. 1:1",
			"2 Pet 1:1",
			"2. Pitrosi 1:1",
			"2. Petulu 1:1",
			"2. Pit. 1:1",
			"2. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lun)", () => {
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lun)", () => {
		const samples = [
			"Juda 1:1",
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle translations (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (lun)", () => {
		assert.deepEqual(p.parse("Lev 1 (LNB04)").osis_and_translations(), [["Lev.1","LNB04"]]);
		assert.deepEqual(p.parse("Lev 1 (LUN62)").osis_and_translations(), [["Lev.1","LUN62"]]);
	});
});
describe("Parser helper should handle book ranges (lun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lun)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowanu - 3 Yowanu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowanu – 3 Yowanu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowanu — 3 Yowanu").osis(), "1John.1-3John.1");
	});
});
