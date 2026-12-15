import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nya.js";

describe("Localized book Gen (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (nya)", () => {
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (nya)", () => {
		const samples = [
			"Genesis 1:1",
			"Gen. 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (nya)", () => {
		assert.equal(p.parse("Eksodo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eks. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ekso 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (nya)", () => {
		const samples = [
			"Eksodo 1:1",
			"Eks. 1:1",
			"Ekso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (nya)", () => {
		assert.equal(p.parse("Levitiko 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (nya)", () => {
		const samples = [
			"Levitiko 1:1",
			"Lev. 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (nya)", () => {
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (nya)", () => {
		const samples = [
			"Numeri 1:1",
			"Num. 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (nya)", () => {
		assert.equal(p.parse("Mphu. 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (nya)", () => {
		const samples = [
			"Mphu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (nya)", () => {
		assert.equal(p.parse("Lun. 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (nya)", () => {
		const samples = [
			"Lun. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (nya)", () => {
		assert.equal(p.parse("Maliro 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mali. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mali 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (nya)", () => {
		const samples = [
			"Maliro 1:1",
			"Mali. 1:1",
			"Mali 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nya)", () => {
		assert.equal(p.parse("Chivumbulutso 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Chiv. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Chiv 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nya)", () => {
		const samples = [
			"Chivumbulutso 1:1",
			"Chiv. 1:1",
			"Chiv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (nya)", () => {
		assert.equal(p.parse("Deuteronomo 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (nya)", () => {
		const samples = [
			"Deuteronomo 1:1",
			"Deut. 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (nya)", () => {
		assert.equal(p.parse("Yoswa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (nya)", () => {
		const samples = [
			"Yoswa 1:1",
			"Yos. 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (nya)", () => {
		assert.equal(p.parse("Oweruza 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ower. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Owe. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Owe 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (nya)", () => {
		const samples = [
			"Oweruza 1:1",
			"Ower. 1:1",
			"Owe. 1:1",
			"Owe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (nya)", () => {
		assert.equal(p.parse("Rut. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rute 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (nya)", () => {
		const samples = [
			"Rut. 1:1",
			"Rute 1:1",
			"Ru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (nya)", () => {
		assert.equal(p.parse("Yesaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yes. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (nya)", () => {
		const samples = [
			"Yesaya 1:1",
			"Yes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (nya)", () => {
		assert.equal(p.parse("1 Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (nya)", () => {
		const samples = [
			"1 Samuele 1:1",
			"1 Samueli 1:1",
			"1 Sam. 1:1",
			"1 Sam 1:1",
			"1. Samuele 1:1",
			"1. Samueli 1:1",
			"1. Sam. 1:1",
			"1. Sam 1:1",
			"1Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (nya)", () => {
		assert.equal(p.parse("2 Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (nya)", () => {
		const samples = [
			"2 Samuele 1:1",
			"2 Samueli 1:1",
			"2 Sam. 1:1",
			"2 Sam 1:1",
			"2. Samuele 1:1",
			"2. Samueli 1:1",
			"2. Sam. 1:1",
			"2. Sam 1:1",
			"2Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (nya)", () => {
		assert.equal(p.parse("1 Mafumu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Maf. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Maf 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mafumu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Maf. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Maf 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Maf. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (nya)", () => {
		const samples = [
			"1 Mafumu 1:1",
			"1 Maf. 1:1",
			"1 Maf 1:1",
			"1. Mafumu 1:1",
			"1. Maf. 1:1",
			"1. Maf 1:1",
			"1Maf. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (nya)", () => {
		assert.equal(p.parse("2 Mafumu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Maf. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Maf 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mafumu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Maf. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Maf 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Maf. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (nya)", () => {
		const samples = [
			"2 Mafumu 1:1",
			"2 Maf. 1:1",
			"2 Maf 1:1",
			"2. Mafumu 1:1",
			"2. Maf. 1:1",
			"2. Maf 1:1",
			"2Maf. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (nya)", () => {
		assert.equal(p.parse("1 Mbiri 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Mbi. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Mbi 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Mbiri 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Mbi. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Mbi 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Mbi. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (nya)", () => {
		const samples = [
			"1 Mbiri 1:1",
			"1 Mbi. 1:1",
			"1 Mbi 1:1",
			"1. Mbiri 1:1",
			"1. Mbi. 1:1",
			"1. Mbi 1:1",
			"1Mbi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (nya)", () => {
		assert.equal(p.parse("2 Mbiri 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Mbi. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Mbi 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Mbiri 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Mbi. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Mbi 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Mbi. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (nya)", () => {
		const samples = [
			"2 Mbiri 1:1",
			"2 Mbi. 1:1",
			"2 Mbi 1:1",
			"2. Mbiri 1:1",
			"2. Mbi. 1:1",
			"2. Mbi 1:1",
			"2Mbi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (nya)", () => {
		assert.equal(p.parse("Ezara 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Eza. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (nya)", () => {
		const samples = [
			"Ezara 1:1",
			"Eza. 1:1",
			"Ezr. 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (nya)", () => {
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (nya)", () => {
		const samples = [
			"Nehemiya 1:1",
			"Neh. 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (nya)", () => {
		assert.equal(p.parse("Estere 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (nya)", () => {
		const samples = [
			"Estere 1:1",
			"Est. 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (nya)", () => {
		assert.equal(p.parse("Yob. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yobu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (nya)", () => {
		const samples = [
			"Yob. 1:1",
			"Yobu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (nya)", () => {
		assert.equal(p.parse("MaSalimo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salimo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Mas. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Masalmo 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (nya)", () => {
		const samples = [
			"MaSalimo 1:1",
			"Salimo 1:1",
			"Mas. 1:1",
			"Masalmo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (nya)", () => {
		assert.equal(p.parse("Miyambo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Miy. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Miy 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (nya)", () => {
		const samples = [
			"Miyambo 1:1",
			"Miy. 1:1",
			"Miy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (nya)", () => {
		assert.equal(p.parse("Mlaliki 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mlal. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mla. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mla 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (nya)", () => {
		const samples = [
			"Mlaliki 1:1",
			"Mlal. 1:1",
			"Mla. 1:1",
			"Mla 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (nya)", () => {
		assert.equal(p.parse("Nyimbo ya Solomoni 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Nyi. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Nyi 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (nya)", () => {
		const samples = [
			"Nyimbo ya Solomoni 1:1",
			"Nyi. 1:1",
			"Nyi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (nya)", () => {
		assert.equal(p.parse("Yeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (nya)", () => {
		const samples = [
			"Yeremiya 1:1",
			"Yer. 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (nya)", () => {
		assert.equal(p.parse("Ezekiele 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekieli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezk. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (nya)", () => {
		const samples = [
			"Ezekiele 1:1",
			"Ezekieli 1:1",
			"Ezek. 1:1",
			"Ezek 1:1",
			"Ezk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (nya)", () => {
		assert.equal(p.parse("Daniele 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danieli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (nya)", () => {
		const samples = [
			"Daniele 1:1",
			"Danieli 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (nya)", () => {
		assert.equal(p.parse("Hoseya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (nya)", () => {
		const samples = [
			"Hoseya 1:1",
			"Hos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (nya)", () => {
		assert.equal(p.parse("Yowele 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoweli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yow. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yow 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (nya)", () => {
		const samples = [
			"Yowele 1:1",
			"Yoweli 1:1",
			"Yow. 1:1",
			"Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (nya)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (nya)", () => {
		const samples = [
			"Amosi 1:1",
			"Amo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (nya)", () => {
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (nya)", () => {
		const samples = [
			"Obadiya 1:1",
			"Oba. 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (nya)", () => {
		assert.equal(p.parse("Yon. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jnh 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (nya)", () => {
		const samples = [
			"Yon. 1:1",
			"Yona 1:1",
			"Jnh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (nya)", () => {
		assert.equal(p.parse("Mik. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (nya)", () => {
		const samples = [
			"Mik. 1:1",
			"Mika 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (nya)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (nya)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nah. 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (nya)", () => {
		assert.equal(p.parse("Habakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (nya)", () => {
		const samples = [
			"Habakuku 1:1",
			"Hab. 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (nya)", () => {
		assert.equal(p.parse("Zefaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (nya)", () => {
		const samples = [
			"Zefaniya 1:1",
			"Zef. 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (nya)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (nya)", () => {
		const samples = [
			"Hagai 1:1",
			"Hag. 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (nya)", () => {
		assert.equal(p.parse("Zekariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (nya)", () => {
		const samples = [
			"Zekariya 1:1",
			"Zek. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (nya)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (nya)", () => {
		const samples = [
			"Malaki 1:1",
			"Mala. 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nya)", () => {
		assert.equal(p.parse("Mateyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nya)", () => {
		const samples = [
			"Mateyu 1:1",
			"Mat. 1:1",
			"Mt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nya)", () => {
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nya)", () => {
		const samples = [
			"Marko 1:1",
			"Mrk. 1:1",
			"Mk. 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nya)", () => {
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nya)", () => {
		const samples = [
			"Luk. 1:1",
			"Luka 1:1",
			"Lk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nya)", () => {
		assert.equal(p.parse("1Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nya)", () => {
		const samples = [
			"1Yoh. 1:1",
			"1 Yohane 1:1",
			"1 Yoh. 1:1",
			"1 Yoh 1:1",
			"1. Yohane 1:1",
			"1. Yoh. 1:1",
			"1. Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nya)", () => {
		assert.equal(p.parse("2Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nya)", () => {
		const samples = [
			"2Yoh. 1:1",
			"2 Yohane 1:1",
			"2 Yoh. 1:1",
			"2 Yoh 1:1",
			"2. Yohane 1:1",
			"2. Yoh. 1:1",
			"2. Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nya)", () => {
		assert.equal(p.parse("3 Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoh. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nya)", () => {
		const samples = [
			"3 Yohane 1:1",
			"3 Yoh. 1:1",
			"3 Yoh 1:1",
			"3Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nya)", () => {
		assert.equal(p.parse("Yohane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nya)", () => {
		const samples = [
			"Yohane 1:1",
			"Yoh. 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nya)", () => {
		assert.equal(p.parse("Machitidwe a Atumwi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Machitidwe 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mac. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mach 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ntc. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nya)", () => {
		const samples = [
			"Machitidwe a Atumwi 1:1",
			"Machitidwe 1:1",
			"Mac. 1:1",
			"Mach 1:1",
			"Ntc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nya)", () => {
		assert.equal(p.parse("aRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Aro. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("aRo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nya)", () => {
		const samples = [
			"aRoma 1:1",
			"Aro. 1:1",
			"aRo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nya)", () => {
		assert.equal(p.parse("1 Akorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ako. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ako 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ako. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ako 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ako. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nya)", () => {
		const samples = [
			"1 Akorinto 1:1",
			"1 Ako. 1:1",
			"1 Ako 1:1",
			"1. Akorinto 1:1",
			"1. Ako. 1:1",
			"1. Ako 1:1",
			"1Ako. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nya)", () => {
		assert.equal(p.parse("2 Akorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ako. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ako 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ako. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ako 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ako. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nya)", () => {
		const samples = [
			"2 Akorinto 1:1",
			"2 Ako. 1:1",
			"2 Ako 1:1",
			"2. Akorinto 1:1",
			"2. Ako. 1:1",
			"2. Ako 1:1",
			"2Ako. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nya)", () => {
		assert.equal(p.parse("aKolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Akol. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("aKol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nya)", () => {
		const samples = [
			"aKolose 1:1",
			"Akol. 1:1",
			"aKol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nya)", () => {
		assert.equal(p.parse("aGalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Agal. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Aga. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("aGa 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nya)", () => {
		const samples = [
			"aGalatiya 1:1",
			"Agal. 1:1",
			"Aga. 1:1",
			"aGa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nya)", () => {
		assert.equal(p.parse("aEfeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Aef. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("aEf 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nya)", () => {
		const samples = [
			"aEfeso 1:1",
			"Aef. 1:1",
			"aEf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nya)", () => {
		assert.equal(p.parse("aFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Afi. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("aFi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nya)", () => {
		const samples = [
			"aFilipi 1:1",
			"Afi. 1:1",
			"aFi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nya)", () => {
		assert.equal(p.parse("1 Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ate. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ate 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ate. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ate 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ate. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nya)", () => {
		const samples = [
			"1 Atesalonika 1:1",
			"1 Ate. 1:1",
			"1 Ate 1:1",
			"1. Atesalonika 1:1",
			"1. Ate. 1:1",
			"1. Ate 1:1",
			"1Ate. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nya)", () => {
		assert.equal(p.parse("2 Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ate. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ate 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ate. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ate 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ate. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nya)", () => {
		const samples = [
			"2 Atesalonika 1:1",
			"2 Ate. 1:1",
			"2 Ate 1:1",
			"2. Atesalonika 1:1",
			"2. Ate. 1:1",
			"2. Ate 1:1",
			"2Ate. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nya)", () => {
		assert.equal(p.parse("1 Timoteyo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteyo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nya)", () => {
		const samples = [
			"1 Timoteyo 1:1",
			"1 Timoteo 1:1",
			"1 Tim. 1:1",
			"1 Tim 1:1",
			"1. Timoteyo 1:1",
			"1. Timoteo 1:1",
			"1. Tim. 1:1",
			"1. Tim 1:1",
			"1Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nya)", () => {
		assert.equal(p.parse("2 Timoteyo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteyo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nya)", () => {
		const samples = [
			"2 Timoteyo 1:1",
			"2 Timoteo 1:1",
			"2 Tim. 1:1",
			"2 Tim 1:1",
			"2. Timoteyo 1:1",
			"2. Timoteo 1:1",
			"2. Tim. 1:1",
			"2. Tim 1:1",
			"2Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nya)", () => {
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nya)", () => {
		const samples = [
			"Tit. 1:1",
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nya)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nya)", () => {
		const samples = [
			"Filemoni 1:1",
			"File. 1:1",
			"Fil. 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nya)", () => {
		assert.equal(p.parse("aHebri 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Aheb. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ahe. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("aHe 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nya)", () => {
		const samples = [
			"aHebri 1:1",
			"Aheb. 1:1",
			"Ahe. 1:1",
			"aHe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nya)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nya)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yak. 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nya)", () => {
		assert.equal(p.parse("1 Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nya)", () => {
		const samples = [
			"1 Petro 1:1",
			"1 Pet. 1:1",
			"1 Pet 1:1",
			"1. Petro 1:1",
			"1. Pet. 1:1",
			"1. Pet 1:1",
			"1Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nya)", () => {
		assert.equal(p.parse("2 Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nya)", () => {
		const samples = [
			"2 Petro 1:1",
			"2 Pet. 1:1",
			"2 Pet 1:1",
			"2. Petro 1:1",
			"2. Pet. 1:1",
			"2. Pet 1:1",
			"2Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nya)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nya)", () => {
		const samples = [
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (nya)", () => {
		assert.equal(p.parse("Tob. 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (nya)", () => {
		const samples = [
			"Tob. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (nya)", () => {
		assert.equal(p.parse("Bar. 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (nya)", () => {
		const samples = [
			"Bar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (nya)", () => {
		assert.equal(p.parse("1 Am. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Am. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Am. 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (nya)", () => {
		const samples = [
			"1 Am. 1:1",
			"1. Am. 1:1",
			"1Am. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (nya)", () => {
		assert.equal(p.parse("2 Am. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Am. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Am. 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (nya)", () => {
		const samples = [
			"2 Am. 1:1",
			"2. Am. 1:1",
			"2Am. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (nya)", () => {
		assert.equal(p.parse("Esr. 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (nya)", () => {
		const samples = [
			"Esr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (nya)", () => {
		assert.equal(p.parse("Yuditi 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (nya)", () => {
		const samples = [
			"Yuditi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude,Jdt (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude,Jdt (nya)", () => {
		assert.equal(p.parse("Yud. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude,Jdt (nya)", () => {
		const samples = [
			"Yud. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle translations (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (nya)", () => {
		assert.deepEqual(p.parse("Lev 1 (BLP-2018)").osis_and_translations(), [["Lev.1","BLP-2018"]]);
		assert.deepEqual(p.parse("Lev 1 (BLY-DC)").osis_and_translations(), [["Lev.1","BLY-DC"]]);
		assert.deepEqual(p.parse("Lev 1 (BLPB2014)").osis_and_translations(), [["Lev.1","BLPB2014"]]);
		assert.deepEqual(p.parse("Lev 1 (CCL)").osis_and_translations(), [["Lev.1","CCL"]]);
	});
});
describe("Parser helper should handle book ranges (nya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nya)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh. - 3 Yohane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh. – 3 Yohane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh. — 3 Yohane").osis(), "1John.1-3John.1");
	});
});
