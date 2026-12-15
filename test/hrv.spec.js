import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hrv.js";

describe("Localized book Gen (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hrv)", () => {
		assert.equal(p.parse("Knjiga Postanka 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Postanak 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Post 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hrv)", () => {
		const samples = [
			"Knjiga Postanka 1:1",
			"Postanak 1:1",
			"Post 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hrv)", () => {
		assert.equal(p.parse("Knjiga Izlaska 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Egzodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Izlazak 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Izl 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hrv)", () => {
		const samples = [
			"Knjiga Izlaska 1:1",
			"Egzodus 1:1",
			"Izlazak 1:1",
			"Exod 1:1",
			"Izl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (hrv)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (hrv)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hrv)", () => {
		assert.equal(p.parse("Levitski zakonik 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levitski zakon 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hrv)", () => {
		const samples = [
			"Levitski zakonik 1:1",
			"Lev 1:1",
			"Levitski zakon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hrv)", () => {
		assert.equal(p.parse("Knjiga Brojeva 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Brojevi 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Br 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hrv)", () => {
		const samples = [
			"Knjiga Brojeva 1:1",
			"Brojevi 1:1",
			"Num 1:1",
			"Br 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (hrv)", () => {
		assert.equal(p.parse("Knjiga Sirahova 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (hrv)", () => {
		const samples = [
			"Knjiga Sirahova 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (hrv)", () => {
		assert.equal(p.parse("Knjiga Mudrosti 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Mudr 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (hrv)", () => {
		const samples = [
			"Knjiga Mudrosti 1:1",
			"Mudr 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hrv)", () => {
		assert.equal(p.parse("Jeremijine tužaljke 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamentacije 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Tužaljke 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Tuž 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hrv)", () => {
		const samples = [
			"Jeremijine tužaljke 1:1",
			"Lamentacije 1:1",
			"Tužaljke 1:1",
			"Lam 1:1",
			"Tuž 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (hrv)", () => {
		assert.equal(p.parse("Pismo Jeremije proroka 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Jeremijino pismo 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (hrv)", () => {
		const samples = [
			"Pismo Jeremije proroka 1:1",
			"Jeremijino pismo 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hrv)", () => {
		assert.equal(p.parse("Otkrivenje Ivanovo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apokalipsa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Otkrivenje 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Otk 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hrv)", () => {
		const samples = [
			"Otkrivenje Ivanovo 1:1",
			"Apokalipsa 1:1",
			"Otkrivenje 1:1",
			"Otk 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (hrv)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (hrv)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hrv)", () => {
		assert.equal(p.parse("Ponovljeni zakon 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Pnz 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hrv)", () => {
		const samples = [
			"Ponovljeni zakon 1:1",
			"Deut 1:1",
			"Pnz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hrv)", () => {
		assert.equal(p.parse("Jošua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jš 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hrv)", () => {
		const samples = [
			"Jošua 1:1",
			"Josh 1:1",
			"Jš 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hrv)", () => {
		assert.equal(p.parse("Knjiga o Sucima 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Suci 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hrv)", () => {
		const samples = [
			"Knjiga o Sucima 1:1",
			"Judg 1:1",
			"Suci 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hrv)", () => {
		assert.equal(p.parse("Knjiga o Ruti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruta 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hrv)", () => {
		const samples = [
			"Knjiga o Ruti 1:1",
			"Ruta 1:1",
			"Ruth 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (hrv)", () => {
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (hrv)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (hrv)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (hrv)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hrv)", () => {
		assert.equal(p.parse("Izaija 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iz 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hrv)", () => {
		const samples = [
			"Izaija 1:1",
			"Isa 1:1",
			"Iz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hrv)", () => {
		assert.equal(p.parse("Druga Samuelova knjiga 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druga knjiga o Samuelu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druga Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druga. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Samuel 2 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hrv)", () => {
		const samples = [
			"Druga Samuelova knjiga 1:1",
			"Druga knjiga o Samuelu 1:1",
			"2 Sam 1:1",
			"2Sam 1:1",
			"Druga Samuelova 1:1",
			"Druga. Samuelova 1:1",
			"2 Samuelova 1:1",
			"2. Samuelova 1:1",
			"II Samuelova 1:1",
			"II. Samuelova 1:1",
			"Samuel 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hrv)", () => {
		assert.equal(p.parse("Prva Samuelova knjiga 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Prva knjiga o Samuelu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Prva Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Prva. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Samuel 1 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hrv)", () => {
		const samples = [
			"Prva Samuelova knjiga 1:1",
			"Prva knjiga o Samuelu 1:1",
			"1 Sam 1:1",
			"1Sam 1:1",
			"Prva Samuelova 1:1",
			"Prva. Samuelova 1:1",
			"1 Samuelova 1:1",
			"1. Samuelova 1:1",
			"I Samuelova 1:1",
			"I. Samuelova 1:1",
			"Samuel 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hrv)", () => {
		assert.equal(p.parse("Prva Kraljevima 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Prva. Kraljevima 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kraljevima 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kraljevima 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Kraljevima 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Kraljevima 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Prva knjiga o Kraljevima 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kr 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Kraljevi 1 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hrv)", () => {
		const samples = [
			"Prva Kraljevima 1:1",
			"Prva. Kraljevima 1:1",
			"1 Kraljevima 1:1",
			"1. Kraljevima 1:1",
			"I Kraljevima 1:1",
			"I. Kraljevima 1:1",
			"Prva knjiga o Kraljevima 1:1",
			"1 Kr 1:1",
			"1Kgs 1:1",
			"Kraljevi 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hrv)", () => {
		assert.equal(p.parse("Druga Kraljevima 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druga. Kraljevima 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kraljevima 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kraljevima 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Kraljevima 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Kraljevima 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druga knjiga o Kraljevima 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Kraljevi 2 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hrv)", () => {
		const samples = [
			"Druga Kraljevima 1:1",
			"Druga. Kraljevima 1:1",
			"2 Kraljevima 1:1",
			"2. Kraljevima 1:1",
			"II Kraljevima 1:1",
			"II. Kraljevima 1:1",
			"Druga knjiga o Kraljevima 1:1",
			"2 Kr 1:1",
			"2Kgs 1:1",
			"Kraljevi 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hrv)", () => {
		assert.equal(p.parse("Prva Ljetopisa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prva. Ljetopisa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ljetopisa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ljetopisa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Ljetopisa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Ljetopisa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prva knjiga Ljetopisa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ljet 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Ljetopisi 1 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hrv)", () => {
		const samples = [
			"Prva Ljetopisa 1:1",
			"Prva. Ljetopisa 1:1",
			"1 Ljetopisa 1:1",
			"1. Ljetopisa 1:1",
			"I Ljetopisa 1:1",
			"I. Ljetopisa 1:1",
			"Prva knjiga Ljetopisa 1:1",
			"1 Ljet 1:1",
			"1Chr 1:1",
			"Ljetopisi 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hrv)", () => {
		assert.equal(p.parse("Druga Ljetopisa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druga. Ljetopisa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ljetopisa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ljetopisa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Ljetopisa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Ljetopisa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druga knjiga Ljetopisa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ljet 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Ljetopisi 2 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hrv)", () => {
		const samples = [
			"Druga Ljetopisa 1:1",
			"Druga. Ljetopisa 1:1",
			"2 Ljetopisa 1:1",
			"2. Ljetopisa 1:1",
			"II Ljetopisa 1:1",
			"II. Ljetopisa 1:1",
			"Druga knjiga Ljetopisa 1:1",
			"2 Ljet 1:1",
			"2Chr 1:1",
			"Ljetopisi 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hrv)", () => {
		assert.equal(p.parse("Knjiga Ezrina 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hrv)", () => {
		const samples = [
			"Knjiga Ezrina 1:1",
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hrv)", () => {
		assert.equal(p.parse("Knjiga Nehemijina 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemija 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hrv)", () => {
		const samples = [
			"Knjiga Nehemijina 1:1",
			"Nehemija 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (hrv)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (hrv)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hrv)", () => {
		assert.equal(p.parse("Estera 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hrv)", () => {
		const samples = [
			"Estera 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hrv)", () => {
		assert.equal(p.parse("Knjiga o Jobu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hrv)", () => {
		const samples = [
			"Knjiga o Jobu 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hrv)", () => {
		assert.equal(p.parse("Psalam 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalme 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hrv)", () => {
		const samples = [
			"Psalam 1:1",
			"Psalme 1:1",
			"Psalmi 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (hrv)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (hrv)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hrv)", () => {
		assert.equal(p.parse("Mudre izreke 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Poslovice 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Izr 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Izreke 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hrv)", () => {
		const samples = [
			"Mudre izreke 1:1",
			"Poslovice 1:1",
			"Prov 1:1",
			"Izr 1:1",
			"Izreke 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hrv)", () => {
		assert.equal(p.parse("Propovjednik 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kohelet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Prop 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hrv)", () => {
		const samples = [
			"Propovjednik 1:1",
			"Kohelet 1:1",
			"Eccl 1:1",
			"Prop 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (hrv)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (hrv)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hrv)", () => {
		assert.equal(p.parse("Pjesma nad pjesmama 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Pj 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hrv)", () => {
		const samples = [
			"Pjesma nad pjesmama 1:1",
			"Song 1:1",
			"Pj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hrv)", () => {
		assert.equal(p.parse("Jeremija 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jr 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hrv)", () => {
		const samples = [
			"Jeremija 1:1",
			"Jer 1:1",
			"Jr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hrv)", () => {
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekijel 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hrv)", () => {
		const samples = [
			"Ezekiel 1:1",
			"Ezek 1:1",
			"Ez 1:1",
			"Ezekijel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hrv)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dn 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danijel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hrv)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
			"Dn 1:1",
			"Danijel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hrv)", () => {
		assert.equal(p.parse("Hošea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoš 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hrv)", () => {
		const samples = [
			"Hošea 1:1",
			"Hos 1:1",
			"Hoš 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hrv)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hrv)", () => {
		const samples = [
			"Joel 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hrv)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hrv)", () => {
		const samples = [
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hrv)", () => {
		assert.equal(p.parse("Obadija 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hrv)", () => {
		const samples = [
			"Obadija 1:1",
			"Obad 1:1",
			"Ob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hrv)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hrv)", () => {
		const samples = [
			"Jonah 1:1",
			"Jona 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hrv)", () => {
		assert.equal(p.parse("Mihej 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mih 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hrv)", () => {
		const samples = [
			"Mihej 1:1",
			"Mic 1:1",
			"Mih 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hrv)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hrv)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hrv)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hrv)", () => {
		const samples = [
			"Habakuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hrv)", () => {
		assert.equal(p.parse("Sefanija 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofonije 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hrv)", () => {
		const samples = [
			"Sefanija 1:1",
			"Sofonije 1:1",
			"Zeph 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hrv)", () => {
		assert.equal(p.parse("Hagaj 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagej 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Agej 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hrv)", () => {
		const samples = [
			"Hagaj 1:1",
			"Hagej 1:1",
			"Agej 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hrv)", () => {
		assert.equal(p.parse("Zaharija 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zah 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hrv)", () => {
		const samples = [
			"Zaharija 1:1",
			"Zech 1:1",
			"Zah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hrv)", () => {
		assert.equal(p.parse("Malahija 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hrv)", () => {
		const samples = [
			"Malahija 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hrv)", () => {
		assert.equal(p.parse("Jevanđelje po Mateju 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Evanðelje po Mateju 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Evanđelje po Mateju 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matej 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hrv)", () => {
		const samples = [
			"Jevanđelje po Mateju 1:1",
			"Evanðelje po Mateju 1:1",
			"Evanđelje po Mateju 1:1",
			"Matej 1:1",
			"Matt 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hrv)", () => {
		assert.equal(p.parse("Jevanđelje po Marku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Evanðelje po Marku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Evanđelje po Marku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hrv)", () => {
		const samples = [
			"Jevanđelje po Marku 1:1",
			"Evanðelje po Marku 1:1",
			"Evanđelje po Marku 1:1",
			"Marko 1:1",
			"Mark 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hrv)", () => {
		assert.equal(p.parse("Jevanđelje po Luki 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Evanðelje po Luki 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Evanđelje po Luki 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hrv)", () => {
		const samples = [
			"Jevanđelje po Luki 1:1",
			"Evanðelje po Luki 1:1",
			"Evanđelje po Luki 1:1",
			"Luka 1:1",
			"Luke 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hrv)", () => {
		assert.equal(p.parse("Prva Ivanova Poslanica 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prva Ivanova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prva. Ivanova Poslanica 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prva. Ivanova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ivanova Poslanica 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ivanova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ivanova Poslanica 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ivanova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Ivanova Poslanica 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Ivanova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Ivanova Poslanica 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Ivanova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prva Ivanova poslanica 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Iv 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ivanova 1 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hrv)", () => {
		const samples = [
			"Prva Ivanova Poslanica 1:1",
			"Prva Ivanova 1:1",
			"Prva. Ivanova Poslanica 1:1",
			"Prva. Ivanova 1:1",
			"1 Ivanova Poslanica 1:1",
			"1 Ivanova 1:1",
			"1. Ivanova Poslanica 1:1",
			"1. Ivanova 1:1",
			"I Ivanova Poslanica 1:1",
			"I Ivanova 1:1",
			"I. Ivanova Poslanica 1:1",
			"I. Ivanova 1:1",
			"Prva Ivanova poslanica 1:1",
			"1John 1:1",
			"1 Iv 1:1",
			"Ivanova 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hrv)", () => {
		assert.equal(p.parse("Druga Ivanova Poslanica 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druga Ivanova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druga. Ivanova Poslanica 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druga. Ivanova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ivanova Poslanica 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ivanova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ivanova Poslanica 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ivanova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Ivanova Poslanica 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Ivanova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Ivanova Poslanica 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Ivanova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druga Ivanova poslanica 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Iv 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Ivanova 2 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hrv)", () => {
		const samples = [
			"Druga Ivanova Poslanica 1:1",
			"Druga Ivanova 1:1",
			"Druga. Ivanova Poslanica 1:1",
			"Druga. Ivanova 1:1",
			"2 Ivanova Poslanica 1:1",
			"2 Ivanova 1:1",
			"2. Ivanova Poslanica 1:1",
			"2. Ivanova 1:1",
			"II Ivanova Poslanica 1:1",
			"II Ivanova 1:1",
			"II. Ivanova Poslanica 1:1",
			"II. Ivanova 1:1",
			"Druga Ivanova poslanica 1:1",
			"2John 1:1",
			"2 Iv 1:1",
			"Ivanova 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hrv)", () => {
		assert.equal(p.parse("Treæa Ivanova Poslanica 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Treæa Ivanova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Treæa. Ivanova Poslanica 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Treæa. Ivanova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Treća Ivanova Poslanica 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Treća Ivanova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Treća. Ivanova Poslanica 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Treća. Ivanova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ivanova Poslanica 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ivanova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ivanova Poslanica 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ivanova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Ivanova Poslanica 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Ivanova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Ivanova Poslanica 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Ivanova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Treæa Ivanova poslanica 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Treća Ivanova poslanica 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Iv 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Ivanova 3 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hrv)", () => {
		const samples = [
			"Treæa Ivanova Poslanica 1:1",
			"Treæa Ivanova 1:1",
			"Treæa. Ivanova Poslanica 1:1",
			"Treæa. Ivanova 1:1",
			"Treća Ivanova Poslanica 1:1",
			"Treća Ivanova 1:1",
			"Treća. Ivanova Poslanica 1:1",
			"Treća. Ivanova 1:1",
			"3 Ivanova Poslanica 1:1",
			"3 Ivanova 1:1",
			"3. Ivanova Poslanica 1:1",
			"3. Ivanova 1:1",
			"III Ivanova Poslanica 1:1",
			"III Ivanova 1:1",
			"III. Ivanova Poslanica 1:1",
			"III. Ivanova 1:1",
			"Treæa Ivanova poslanica 1:1",
			"Treća Ivanova poslanica 1:1",
			"3John 1:1",
			"3 Iv 1:1",
			"Ivanova 3 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hrv)", () => {
		assert.equal(p.parse("Jevanđelje po Ivanu 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Evanðelje po Ivanu 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Evanđelje po Ivanu 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ivan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Iv 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hrv)", () => {
		const samples = [
			"Jevanđelje po Ivanu 1:1",
			"Evanðelje po Ivanu 1:1",
			"Evanđelje po Ivanu 1:1",
			"Ivan 1:1",
			"John 1:1",
			"Iv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hrv)", () => {
		assert.equal(p.parse("Djela apostolska 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Dj 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Djela 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hrv)", () => {
		const samples = [
			"Djela apostolska 1:1",
			"Acts 1:1",
			"Dj 1:1",
			"Djela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hrv)", () => {
		assert.equal(p.parse("Pavlova poslanica Rimljanima 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Poslanica Rimljanima 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rimljanima 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rim 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hrv)", () => {
		const samples = [
			"Pavlova poslanica Rimljanima 1:1",
			"Poslanica Rimljanima 1:1",
			"Rimljanima 1:1",
			"Rim 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hrv)", () => {
		assert.equal(p.parse("Prva Korinćanima Poslanica 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prva Korinćanima 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prva. Korinćanima Poslanica 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prva. Korinćanima 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinćanima Poslanica 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinćanima 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinćanima Poslanica 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinćanima 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korinćanima Poslanica 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korinćanima 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinćanima Poslanica 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinćanima 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pavlova prva poslanica Korinćanima 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prva poslanica Korinæanima 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prva poslanica Korinćanima 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Korinćanima 1 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hrv)", () => {
		const samples = [
			"Prva Korinćanima Poslanica 1:1",
			"Prva Korinćanima 1:1",
			"Prva. Korinćanima Poslanica 1:1",
			"Prva. Korinćanima 1:1",
			"1 Korinćanima Poslanica 1:1",
			"1 Korinćanima 1:1",
			"1. Korinćanima Poslanica 1:1",
			"1. Korinćanima 1:1",
			"I Korinćanima Poslanica 1:1",
			"I Korinćanima 1:1",
			"I. Korinćanima Poslanica 1:1",
			"I. Korinćanima 1:1",
			"Pavlova prva poslanica Korinćanima 1:1",
			"Prva poslanica Korinæanima 1:1",
			"Prva poslanica Korinćanima 1:1",
			"1 Kor 1:1",
			"1Cor 1:1",
			"Korinćanima 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hrv)", () => {
		assert.equal(p.parse("Druga Korinćanima Poslanica 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druga Korinćanima 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druga. Korinćanima Poslanica 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druga. Korinćanima 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinćanima Poslanica 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinćanima 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinćanima Poslanica 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinćanima 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korinćanima Poslanica 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korinćanima 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinćanima Poslanica 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinćanima 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pavlova druga poslanica Korinćanima 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druga poslanica Korinæanima 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druga poslanica Korinćanima 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Korinćanima 2 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hrv)", () => {
		const samples = [
			"Druga Korinćanima Poslanica 1:1",
			"Druga Korinćanima 1:1",
			"Druga. Korinćanima Poslanica 1:1",
			"Druga. Korinćanima 1:1",
			"2 Korinćanima Poslanica 1:1",
			"2 Korinćanima 1:1",
			"2. Korinćanima Poslanica 1:1",
			"2. Korinćanima 1:1",
			"II Korinćanima Poslanica 1:1",
			"II Korinćanima 1:1",
			"II. Korinćanima Poslanica 1:1",
			"II. Korinćanima 1:1",
			"Pavlova druga poslanica Korinćanima 1:1",
			"Druga poslanica Korinæanima 1:1",
			"Druga poslanica Korinćanima 1:1",
			"2 Kor 1:1",
			"2Cor 1:1",
			"Korinćanima 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hrv)", () => {
		assert.equal(p.parse("Pavlova poslanica Galaćanima 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Poslanica Galaæanima 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Poslanica Galaćanima 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaćanima 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hrv)", () => {
		const samples = [
			"Pavlova poslanica Galaćanima 1:1",
			"Poslanica Galaæanima 1:1",
			"Poslanica Galaćanima 1:1",
			"Galaćanima 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hrv)", () => {
		assert.equal(p.parse("Pavlova poslanica Efežanima 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Poslanica Efežanima 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efežanima 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hrv)", () => {
		const samples = [
			"Pavlova poslanica Efežanima 1:1",
			"Poslanica Efežanima 1:1",
			"Efežanima 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hrv)", () => {
		assert.equal(p.parse("Pavlova poslanica Filipljanima 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Poslanica Filipljanima 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipljanima 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hrv)", () => {
		const samples = [
			"Pavlova poslanica Filipljanima 1:1",
			"Poslanica Filipljanima 1:1",
			"Filipljanima 1:1",
			"Phil 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hrv)", () => {
		assert.equal(p.parse("Pavlova poslanica Kološanima 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Poslanica Kološanima 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kološanima 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hrv)", () => {
		const samples = [
			"Pavlova poslanica Kološanima 1:1",
			"Poslanica Kološanima 1:1",
			"Kološanima 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hrv)", () => {
		assert.equal(p.parse("Prva Solunjanima Poslanica 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prva Solunjanima 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prva. Solunjanima Poslanica 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prva. Solunjanima 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Solunjanima Poslanica 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Solunjanima 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Solunjanima Poslanica 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Solunjanima 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Solunjanima Poslanica 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Solunjanima 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Solunjanima Poslanica 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Solunjanima 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pavlova prva poslanica Solunjanima 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prva poslanica Solunjanima 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Sol 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Solunjanima 1 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hrv)", () => {
		const samples = [
			"Prva Solunjanima Poslanica 1:1",
			"Prva Solunjanima 1:1",
			"Prva. Solunjanima Poslanica 1:1",
			"Prva. Solunjanima 1:1",
			"1 Solunjanima Poslanica 1:1",
			"1 Solunjanima 1:1",
			"1. Solunjanima Poslanica 1:1",
			"1. Solunjanima 1:1",
			"I Solunjanima Poslanica 1:1",
			"I Solunjanima 1:1",
			"I. Solunjanima Poslanica 1:1",
			"I. Solunjanima 1:1",
			"Pavlova prva poslanica Solunjanima 1:1",
			"Prva poslanica Solunjanima 1:1",
			"1Thess 1:1",
			"1 Sol 1:1",
			"Solunjanima 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hrv)", () => {
		assert.equal(p.parse("Druga Solunjanima Poslanica 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druga Solunjanima 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druga. Solunjanima Poslanica 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druga. Solunjanima 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Solunjanima Poslanica 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Solunjanima 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Solunjanima Poslanica 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Solunjanima 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Solunjanima Poslanica 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Solunjanima 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Solunjanima Poslanica 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Solunjanima 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pavlova druga poslanica Solunjanima 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druga poslanica Solunjanima 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Solunjanima 2 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hrv)", () => {
		const samples = [
			"Druga Solunjanima Poslanica 1:1",
			"Druga Solunjanima 1:1",
			"Druga. Solunjanima Poslanica 1:1",
			"Druga. Solunjanima 1:1",
			"2 Solunjanima Poslanica 1:1",
			"2 Solunjanima 1:1",
			"2. Solunjanima Poslanica 1:1",
			"2. Solunjanima 1:1",
			"II Solunjanima Poslanica 1:1",
			"II Solunjanima 1:1",
			"II. Solunjanima Poslanica 1:1",
			"II. Solunjanima 1:1",
			"Pavlova druga poslanica Solunjanima 1:1",
			"Druga poslanica Solunjanima 1:1",
			"2Thess 1:1",
			"2 Sol 1:1",
			"Solunjanima 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hrv)", () => {
		assert.equal(p.parse("Prva Timoteju Poslanica 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prva Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prva. Timoteju Poslanica 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prva. Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteju Poslanica 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteju Poslanica 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteju Poslanica 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteju Poslanica 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pavlova prva poslanica Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prva poslanica Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Timoteju 1 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hrv)", () => {
		const samples = [
			"Prva Timoteju Poslanica 1:1",
			"Prva Timoteju 1:1",
			"Prva. Timoteju Poslanica 1:1",
			"Prva. Timoteju 1:1",
			"1 Timoteju Poslanica 1:1",
			"1 Timoteju 1:1",
			"1. Timoteju Poslanica 1:1",
			"1. Timoteju 1:1",
			"I Timoteju Poslanica 1:1",
			"I Timoteju 1:1",
			"I. Timoteju Poslanica 1:1",
			"I. Timoteju 1:1",
			"Pavlova prva poslanica Timoteju 1:1",
			"Prva poslanica Timoteju 1:1",
			"1 Tim 1:1",
			"1Tim 1:1",
			"Timoteju 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hrv)", () => {
		assert.equal(p.parse("Druga Timoteju Poslanica 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druga Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druga. Timoteju Poslanica 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druga. Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteju Poslanica 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteju Poslanica 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteju Poslanica 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteju Poslanica 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pavlova druga poslanica Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druga poslanica Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Timoteju 2 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hrv)", () => {
		const samples = [
			"Druga Timoteju Poslanica 1:1",
			"Druga Timoteju 1:1",
			"Druga. Timoteju Poslanica 1:1",
			"Druga. Timoteju 1:1",
			"2 Timoteju Poslanica 1:1",
			"2 Timoteju 1:1",
			"2. Timoteju Poslanica 1:1",
			"2. Timoteju 1:1",
			"II Timoteju Poslanica 1:1",
			"II Timoteju 1:1",
			"II. Timoteju Poslanica 1:1",
			"II. Timoteju 1:1",
			"Pavlova druga poslanica Timoteju 1:1",
			"Druga poslanica Timoteju 1:1",
			"2 Tim 1:1",
			"2Tim 1:1",
			"Timoteju 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hrv)", () => {
		assert.equal(p.parse("Pavlova poslanica Titu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Poslanica Titu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hrv)", () => {
		const samples = [
			"Pavlova poslanica Titu 1:1",
			"Poslanica Titu 1:1",
			"Titus 1:1",
			"Titu 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hrv)", () => {
		assert.equal(p.parse("Pavlova poslanica Filemonu 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Poslanica Filemonu 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonu 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hrv)", () => {
		const samples = [
			"Pavlova poslanica Filemonu 1:1",
			"Poslanica Filemonu 1:1",
			"Filemonu 1:1",
			"Phlm 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hrv)", () => {
		assert.equal(p.parse("Pavlova poslanica Hebrejima 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Poslanica Hebrejima 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrejima 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hrv)", () => {
		const samples = [
			"Pavlova poslanica Hebrejima 1:1",
			"Poslanica Hebrejima 1:1",
			"Hebrejima 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hrv)", () => {
		assert.equal(p.parse("Jakovljeva poslanica 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakovljeva 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hrv)", () => {
		const samples = [
			"Jakovljeva poslanica 1:1",
			"Jakovljeva 1:1",
			"Jak 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hrv)", () => {
		assert.equal(p.parse("Prva Petrova Poslanica 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prva Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prva. Petrova Poslanica 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prva. Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petrova Poslanica 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrova Poslanica 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petrova Poslanica 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petrova Poslanica 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prva Petrova poslanica 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Petrova 1 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hrv)", () => {
		const samples = [
			"Prva Petrova Poslanica 1:1",
			"Prva Petrova 1:1",
			"Prva. Petrova Poslanica 1:1",
			"Prva. Petrova 1:1",
			"1 Petrova Poslanica 1:1",
			"1 Petrova 1:1",
			"1. Petrova Poslanica 1:1",
			"1. Petrova 1:1",
			"I Petrova Poslanica 1:1",
			"I Petrova 1:1",
			"I. Petrova Poslanica 1:1",
			"I. Petrova 1:1",
			"Prva Petrova poslanica 1:1",
			"1 Pt 1:1",
			"1Pet 1:1",
			"Petrova 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hrv)", () => {
		assert.equal(p.parse("Druga Petrova Poslanica 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druga Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druga. Petrova Poslanica 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druga. Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petrova Poslanica 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrova Poslanica 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petrova Poslanica 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petrova Poslanica 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druga Petrova poslanica 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Petrova 2 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hrv)", () => {
		const samples = [
			"Druga Petrova Poslanica 1:1",
			"Druga Petrova 1:1",
			"Druga. Petrova Poslanica 1:1",
			"Druga. Petrova 1:1",
			"2 Petrova Poslanica 1:1",
			"2 Petrova 1:1",
			"2. Petrova Poslanica 1:1",
			"2. Petrova 1:1",
			"II Petrova Poslanica 1:1",
			"II Petrova 1:1",
			"II. Petrova Poslanica 1:1",
			"II. Petrova 1:1",
			"Druga Petrova poslanica 1:1",
			"2 Pt 1:1",
			"2Pet 1:1",
			"Petrova 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hrv)", () => {
		assert.equal(p.parse("Poslanica Jude apostola 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judina poslanica 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judina 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hrv)", () => {
		const samples = [
			"Poslanica Jude apostola 1:1",
			"Judina poslanica 1:1",
			"Judina 1:1",
			"Jude 1:1",
			"Jd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (hrv)", () => {
		assert.equal(p.parse("Tobija 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (hrv)", () => {
		const samples = [
			"Tobija 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (hrv)", () => {
		assert.equal(p.parse("Judita 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (hrv)", () => {
		const samples = [
			"Judita 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (hrv)", () => {
		assert.equal(p.parse("Baruh 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (hrv)", () => {
		const samples = [
			"Baruh 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (hrv)", () => {
		assert.equal(p.parse("Suzana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Suz 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (hrv)", () => {
		const samples = [
			"Suzana 1:1",
			"Sus 1:1",
			"Suz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (hrv)", () => {
		assert.equal(p.parse("Druga knjiga o Makabejcima 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (hrv)", () => {
		const samples = [
			"Druga knjiga o Makabejcima 1:1",
			"2 Mak 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (hrv)", () => {
		assert.equal(p.parse("Treća knjiga o Makabejcima 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (hrv)", () => {
		const samples = [
			"Treća knjiga o Makabejcima 1:1",
			"3 Mak 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (hrv)", () => {
		assert.equal(p.parse("4 Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (hrv)", () => {
		const samples = [
			"4 Mak 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (hrv)", () => {
		assert.equal(p.parse("Prva knjiga o Makabejcima 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (hrv)", () => {
		const samples = [
			"Prva knjiga o Makabejcima 1:1",
			"1 Mak 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (hrv)", () => {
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
describe("Parser helper should handle chapters (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (hrv)", () => {
		assert.equal(p.parse("Titus 1:1, poglavlja 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 poglavlja 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, poglavlje 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 poglavlje 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, glava 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 glava 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (hrv)", () => {
		assert.equal(p.parse("Exod 1:1 verse 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (hrv)", () => {
		assert.equal(p.parse("Exod 1:1 i 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 i 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (hrv)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (hrv)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (hrv)", () => {
		assert.deepEqual(p.parse("Lev 1 (CKK)").osis_and_translations(), [["Lev.1","CKK"]]);
	});
});
describe("Parser helper should handle book ranges (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hrv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Prva Ivanova Poslanica - Treæa Ivanova Poslanica").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Prva Ivanova Poslanica – Treæa Ivanova Poslanica").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Prva Ivanova Poslanica — Treæa Ivanova Poslanica").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (hrv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (hrv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
