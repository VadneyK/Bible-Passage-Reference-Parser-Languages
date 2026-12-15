import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ita.js";

describe("Localized book Gen (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ita)", () => {
		assert.equal(p.parse("Genesi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ge 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ita)", () => {
		const samples = [
			"Genesi 1:1",
			"Gen 1:1",
			"Ge 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ita)", () => {
		assert.equal(p.parse("Esodo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Es 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ita)", () => {
		const samples = [
			"Esodo 1:1",
			"Exod 1:1",
			"Es 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (ita)", () => {
		assert.equal(p.parse("Bel e il Drago 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (ita)", () => {
		const samples = [
			"Bel e il Drago 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ita)", () => {
		assert.equal(p.parse("Levitico 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Le 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ita)", () => {
		const samples = [
			"Levitico 1:1",
			"Lev 1:1",
			"Le 1:1",
			"Lv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ita)", () => {
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nm 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nu 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ita)", () => {
		const samples = [
			"Numeri 1:1",
			"Num 1:1",
			"Nm 1:1",
			"Nu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (ita)", () => {
		assert.equal(p.parse("Sapienza di Siracide 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sapienza di Sirach 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ecclesiastico 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Siracide 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Siràcide 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (ita)", () => {
		const samples = [
			"Sapienza di Siracide 1:1",
			"Sapienza di Sirach 1:1",
			"Ecclesiastico 1:1",
			"Siracide 1:1",
			"Siràcide 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (ita)", () => {
		assert.equal(p.parse("Sapienza di Salomone 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sapienza 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sap 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (ita)", () => {
		const samples = [
			"Sapienza di Salomone 1:1",
			"Sapienza 1:1",
			"Sap 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ita)", () => {
		assert.equal(p.parse("Lamentazioni 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("La 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ita)", () => {
		const samples = [
			"Lamentazioni 1:1",
			"Lam 1:1",
			"La 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (ita)", () => {
		assert.equal(p.parse("Lettera di Geremia 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Let-ger 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (ita)", () => {
		const samples = [
			"Lettera di Geremia 1:1",
			"Let-ger 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ita)", () => {
		assert.equal(p.parse("Apocalisse di Giovanni 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rivelazione 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalisse 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Riv 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ita)", () => {
		const samples = [
			"Apocalisse di Giovanni 1:1",
			"Rivelazione 1:1",
			"Apocalisse 1:1",
			"Rev 1:1",
			"Riv 1:1",
			"Ap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (ita)", () => {
		assert.equal(p.parse("Orazione di Manasse Re di Giuda 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Preghiera di Manasse 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Orazione di Manasse 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (ita)", () => {
		const samples = [
			"Orazione di Manasse Re di Giuda 1:1",
			"Preghiera di Manasse 1:1",
			"Orazione di Manasse 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ita)", () => {
		assert.equal(p.parse("Deuteronomio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("De 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dt 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ita)", () => {
		const samples = [
			"Deuteronomio 1:1",
			"Deut 1:1",
			"De 1:1",
			"Dt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ita)", () => {
		assert.equal(p.parse("Giosuè 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Giosué 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Gs 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ita)", () => {
		const samples = [
			"Giosuè 1:1",
			"Giosué 1:1",
			"Josh 1:1",
			"Gs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ita)", () => {
		assert.equal(p.parse("Giudici 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Gdc 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ita)", () => {
		const samples = [
			"Giudici 1:1",
			"Judg 1:1",
			"Gdc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ita)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rt 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ita)", () => {
		const samples = [
			"Ruth 1:1",
			"Rut 1:1",
			"Rt 1:1",
			"Ru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (ita)", () => {
		assert.equal(p.parse("Primo Ésdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Primo. Ésdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prima Ésdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prima. Ésdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1° Ésdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1°. Ésdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Ésdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ésdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ésdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ésdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Esdra greco 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Primo Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Primo. Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prima Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prima. Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1° Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1°. Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Terzo Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Terzo. Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Terza Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Terza. Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3° Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3°. Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3 Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3. Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("III Esdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("III. Esdra 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (ita)", () => {
		const samples = [
			"Primo Ésdras 1:1",
			"Primo. Ésdras 1:1",
			"Prima Ésdras 1:1",
			"Prima. Ésdras 1:1",
			"1° Ésdras 1:1",
			"1°. Ésdras 1:1",
			"1 Ésdras 1:1",
			"1. Ésdras 1:1",
			"I Ésdras 1:1",
			"I. Ésdras 1:1",
			"Esdra greco 1:1",
			"1 Esdra 1:1",
			"1 Esd 1:1",
			"1Esd 1:1",
			"Primo Esdra 1:1",
			"Primo. Esdra 1:1",
			"Prima Esdra 1:1",
			"Prima. Esdra 1:1",
			"1° Esdra 1:1",
			"1°. Esdra 1:1",
			"1. Esdra 1:1",
			"I Esdra 1:1",
			"I. Esdra 1:1",
			"Terzo Esdra 1:1",
			"Terzo. Esdra 1:1",
			"Terza Esdra 1:1",
			"Terza. Esdra 1:1",
			"3° Esdra 1:1",
			"3°. Esdra 1:1",
			"3 Esdra 1:1",
			"3. Esdra 1:1",
			"III Esdra 1:1",
			"III. Esdra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (ita)", () => {
		assert.equal(p.parse("Secondo Ésdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Secondo. Ésdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Seconda Ésdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Seconda. Ésdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2° Ésdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2°. Ésdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ésdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ésdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ésdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ésdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Quarto Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Quarto. Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Quarta Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Quarta. Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4° Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4°. Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4 Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4. Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("IV Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("IV. Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Secondo Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Secondo. Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Seconda Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Seconda. Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2° Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2°. Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Esdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Esdra 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (ita)", () => {
		const samples = [
			"Secondo Ésdras 1:1",
			"Secondo. Ésdras 1:1",
			"Seconda Ésdras 1:1",
			"Seconda. Ésdras 1:1",
			"2° Ésdras 1:1",
			"2°. Ésdras 1:1",
			"2 Ésdras 1:1",
			"2. Ésdras 1:1",
			"II Ésdras 1:1",
			"II. Ésdras 1:1",
			"2 Esdra 1:1",
			"2 Esd 1:1",
			"2Esd 1:1",
			"Quarto Esdra 1:1",
			"Quarto. Esdra 1:1",
			"Quarta Esdra 1:1",
			"Quarta. Esdra 1:1",
			"4° Esdra 1:1",
			"4°. Esdra 1:1",
			"4 Esdra 1:1",
			"4. Esdra 1:1",
			"IV Esdra 1:1",
			"IV. Esdra 1:1",
			"Secondo Esdra 1:1",
			"Secondo. Esdra 1:1",
			"Seconda Esdra 1:1",
			"Seconda. Esdra 1:1",
			"2° Esdra 1:1",
			"2°. Esdra 1:1",
			"2. Esdra 1:1",
			"II Esdra 1:1",
			"II. Esdra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ita)", () => {
		assert.equal(p.parse("Esdra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ed 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ita)", () => {
		const samples = [
			"Esdra 1:1",
			"Ezra 1:1",
			"Esd 1:1",
			"Ed 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ita)", () => {
		assert.equal(p.parse("Isaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ita)", () => {
		const samples = [
			"Isaia 1:1",
			"Isa 1:1",
			"Is 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ita)", () => {
		assert.equal(p.parse("Primo Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primo. Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Prima Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Prima. Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1° Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1°. Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 S 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primo libro di Samuele 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ita)", () => {
		const samples = [
			"Primo Samuele 1:1",
			"Primo. Samuele 1:1",
			"Prima Samuele 1:1",
			"Prima. Samuele 1:1",
			"1° Samuele 1:1",
			"1°. Samuele 1:1",
			"1 Samuele 1:1",
			"1. Samuele 1:1",
			"I Samuele 1:1",
			"I. Samuele 1:1",
			"1 Sam 1:1",
			"1Sam 1:1",
			"1 S 1:1",
			"Primo libro di Samuele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ita)", () => {
		assert.equal(p.parse("Secondo Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Secondo. Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Seconda Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Seconda. Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2° Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2°. Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Secondo libro di Samuele 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ita)", () => {
		const samples = [
			"Secondo Samuele 1:1",
			"Secondo. Samuele 1:1",
			"Seconda Samuele 1:1",
			"Seconda. Samuele 1:1",
			"2° Samuele 1:1",
			"2°. Samuele 1:1",
			"2 Samuele 1:1",
			"2. Samuele 1:1",
			"II Samuele 1:1",
			"II. Samuele 1:1",
			"2 Sam 1:1",
			"2Sam 1:1",
			"2 S 1:1",
			"Secondo libro di Samuele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ita)", () => {
		assert.equal(p.parse("Primo Re 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Primo. Re 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Prima Re 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Prima. Re 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1° Re 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1°. Re 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Re 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Re 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Re 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Re 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 R 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Primo libro dei Re 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ita)", () => {
		const samples = [
			"Primo Re 1:1",
			"Primo. Re 1:1",
			"Prima Re 1:1",
			"Prima. Re 1:1",
			"1° Re 1:1",
			"1°. Re 1:1",
			"1 Re 1:1",
			"1. Re 1:1",
			"I Re 1:1",
			"I. Re 1:1",
			"1Kgs 1:1",
			"1 R 1:1",
			"Primo libro dei Re 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ita)", () => {
		assert.equal(p.parse("Secondo Re 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Secondo. Re 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Seconda Re 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Seconda. Re 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2° Re 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2°. Re 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Re 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Re 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Re 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Re 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 R 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Secondo libro dei Re 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ita)", () => {
		const samples = [
			"Secondo Re 1:1",
			"Secondo. Re 1:1",
			"Seconda Re 1:1",
			"Seconda. Re 1:1",
			"2° Re 1:1",
			"2°. Re 1:1",
			"2 Re 1:1",
			"2. Re 1:1",
			"II Re 1:1",
			"II. Re 1:1",
			"2Kgs 1:1",
			"2 R 1:1",
			"Secondo libro dei Re 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ita)", () => {
		assert.equal(p.parse("Primo Cronache 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Primo. Cronache 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prima Cronache 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prima. Cronache 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1° Cronache 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1°. Cronache 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Cronache 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Cronache 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Cronache 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Cronache 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Cr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Croniche 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Primo libro delle Cronache 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ita)", () => {
		const samples = [
			"Primo Cronache 1:1",
			"Primo. Cronache 1:1",
			"Prima Cronache 1:1",
			"Prima. Cronache 1:1",
			"1° Cronache 1:1",
			"1°. Cronache 1:1",
			"1 Cronache 1:1",
			"1. Cronache 1:1",
			"I Cronache 1:1",
			"I. Cronache 1:1",
			"1 Cr 1:1",
			"1Chr 1:1",
			"I Croniche 1:1",
			"Primo libro delle Cronache 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ita)", () => {
		assert.equal(p.parse("Secondo Cronache 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Secondo. Cronache 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Seconda Cronache 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Seconda. Cronache 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2° Cronache 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2°. Cronache 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Cronache 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Cronache 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Cronache 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Cronache 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Cr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Croniche 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Secondo libro delle Cronache 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ita)", () => {
		const samples = [
			"Secondo Cronache 1:1",
			"Secondo. Cronache 1:1",
			"Seconda Cronache 1:1",
			"Seconda. Cronache 1:1",
			"2° Cronache 1:1",
			"2°. Cronache 1:1",
			"2 Cronache 1:1",
			"2. Cronache 1:1",
			"II Cronache 1:1",
			"II. Cronache 1:1",
			"2 Cr 1:1",
			"2Chr 1:1",
			"II Croniche 1:1",
			"Secondo libro delle Cronache 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ita)", () => {
		assert.equal(p.parse("Neemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Ne 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ita)", () => {
		const samples = [
			"Neemia 1:1",
			"Neh 1:1",
			"Ne 1:1",
			"Nehemia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (ita)", () => {
		assert.equal(p.parse("Ester (versione greca) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester (greco) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester greco 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (ita)", () => {
		const samples = [
			"Ester (versione greca) 1:1",
			"Ester (greco) 1:1",
			"Ester greco 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ita)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Et 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ita)", () => {
		const samples = [
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
			"Et 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ita)", () => {
		assert.equal(p.parse("Giobbe 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Gb 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ita)", () => {
		const samples = [
			"Giobbe 1:1",
			"Job 1:1",
			"Gb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ita)", () => {
		assert.equal(p.parse("Salmi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sal 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sl 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ita)", () => {
		const samples = [
			"Salmi 1:1",
			"Salmo 1:1",
			"Sal 1:1",
			"Ps 1:1",
			"Sl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (ita)", () => {
		assert.equal(p.parse("Preghiera di Azaria 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (ita)", () => {
		const samples = [
			"Preghiera di Azaria 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ita)", () => {
		assert.equal(p.parse("Proverbi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pr 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ita)", () => {
		const samples = [
			"Proverbi 1:1",
			"Prov 1:1",
			"Pr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ita)", () => {
		assert.equal(p.parse("Ecclesiaste 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Qohèlet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Qoelet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Qoèlet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecc 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ec 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Qo 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ita)", () => {
		const samples = [
			"Ecclesiaste 1:1",
			"Qohèlet 1:1",
			"Qoelet 1:1",
			"Qoèlet 1:1",
			"Eccl 1:1",
			"Ecc 1:1",
			"Ec 1:1",
			"Qo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (ita)", () => {
		assert.equal(p.parse("Cantico dei tre giovani nella fornace 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Cantico dei tre fanciulli 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (ita)", () => {
		const samples = [
			"Cantico dei tre giovani nella fornace 1:1",
			"Cantico dei tre fanciulli 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ita)", () => {
		assert.equal(p.parse("Cantico dei Cantici 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantico di Salomone 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantico dei cantici 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantico 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ca 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ct 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantico de' Cantici 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ita)", () => {
		const samples = [
			"Cantico dei Cantici 1:1",
			"Cantico di Salomone 1:1",
			"Cantico dei cantici 1:1",
			"Cantico 1:1",
			"Song 1:1",
			"Ca 1:1",
			"Ct 1:1",
			"Cantico de' Cantici 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ita)", () => {
		assert.equal(p.parse("Jeremiah 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Geremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ger 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Gr 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ita)", () => {
		const samples = [
			"Jeremiah 1:1",
			"Geremia 1:1",
			"Ger 1:1",
			"Jer 1:1",
			"Gr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ita)", () => {
		assert.equal(p.parse("Ezechiele 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ita)", () => {
		const samples = [
			"Ezechiele 1:1",
			"Ezek 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ita)", () => {
		assert.equal(p.parse("Daniele 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Da 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dn 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ita)", () => {
		const samples = [
			"Daniele 1:1",
			"Dan 1:1",
			"Da 1:1",
			"Dn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ita)", () => {
		assert.equal(p.parse("Osea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Os 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ita)", () => {
		const samples = [
			"Osea 1:1",
			"Hos 1:1",
			"Os 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ita)", () => {
		assert.equal(p.parse("Gioele 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Gioe 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Gl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ita)", () => {
		const samples = [
			"Gioele 1:1",
			"Gioe 1:1",
			"Joel 1:1",
			"Gl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ita)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ita)", () => {
		const samples = [
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ita)", () => {
		assert.equal(p.parse("Ovadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ita)", () => {
		const samples = [
			"Ovadia 1:1",
			"Abdia 1:1",
			"Obad 1:1",
			"Abd 1:1",
			"Ad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ita)", () => {
		assert.equal(p.parse("Giona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Gio 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Gn 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ita)", () => {
		const samples = [
			"Giona 1:1",
			"Jonah 1:1",
			"Gio 1:1",
			"Gn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ita)", () => {
		assert.equal(p.parse("Michea 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ita)", () => {
		const samples = [
			"Michea 1:1",
			"Mic 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ita)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Na 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ita)", () => {
		const samples = [
			"Nahum 1:1",
			"Naum 1:1",
			"Nah 1:1",
			"Na 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ita)", () => {
		assert.equal(p.parse("Abacuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ac 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habacuc 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ita)", () => {
		const samples = [
			"Abacuc 1:1",
			"Hab 1:1",
			"Ab 1:1",
			"Ac 1:1",
			"Habacuc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ita)", () => {
		assert.equal(p.parse("Sofonia 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("So 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ita)", () => {
		const samples = [
			"Sofonia 1:1",
			"Zeph 1:1",
			"Sof 1:1",
			"So 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ita)", () => {
		assert.equal(p.parse("Aggeo 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ita)", () => {
		const samples = [
			"Aggeo 1:1",
			"Hag 1:1",
			"Ag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ita)", () => {
		assert.equal(p.parse("Zaccaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zac 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Za 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zc 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ita)", () => {
		const samples = [
			"Zaccaria 1:1",
			"Zech 1:1",
			"Zac 1:1",
			"Za 1:1",
			"Zc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ita)", () => {
		assert.equal(p.parse("Malachia 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Ml 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ita)", () => {
		const samples = [
			"Malachia 1:1",
			"Mal 1:1",
			"Ml 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ita)", () => {
		assert.equal(p.parse("Vangelo di San Matteo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Vangelo di San. Matteo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Vangelo di Matteo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Vangelo di. Matteo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matteo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Evangelo di S. Matteo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Vangelo secondo Matteo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ita)", () => {
		const samples = [
			"Vangelo di San Matteo 1:1",
			"Vangelo di San. Matteo 1:1",
			"Vangelo di Matteo 1:1",
			"Vangelo di. Matteo 1:1",
			"Matteo 1:1",
			"Matt 1:1",
			"Mt 1:1",
			"Evangelo di S. Matteo 1:1",
			"Vangelo secondo Matteo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ita)", () => {
		assert.equal(p.parse("Vangelo di San Marco 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Vangelo di San. Marco 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Vangelo di Marco 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Vangelo di. Marco 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marco 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Evangelo di S. Marco 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Vangelo secondo Marco 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ita)", () => {
		const samples = [
			"Vangelo di San Marco 1:1",
			"Vangelo di San. Marco 1:1",
			"Vangelo di Marco 1:1",
			"Vangelo di. Marco 1:1",
			"Marco 1:1",
			"Mark 1:1",
			"Mc 1:1",
			"Mr 1:1",
			"Evangelo di S. Marco 1:1",
			"Vangelo secondo Marco 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ita)", () => {
		assert.equal(p.parse("Vangelo di San Luca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Vangelo di San. Luca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Vangelo di Luca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Vangelo di. Luca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Evangelo di S. Luca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Vangelo secondo Luca 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ita)", () => {
		const samples = [
			"Vangelo di San Luca 1:1",
			"Vangelo di San. Luca 1:1",
			"Vangelo di Luca 1:1",
			"Vangelo di. Luca 1:1",
			"Luca 1:1",
			"Luke 1:1",
			"Lc 1:1",
			"Lu 1:1",
			"Evangelo di S. Luca 1:1",
			"Vangelo secondo Luca 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ita)", () => {
		assert.equal(p.parse("Prima lettera di Giovanni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Giovanni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Gv 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primo Giovanni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primo. Giovanni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prima Giovanni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prima. Giovanni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1° Giovanni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1°. Giovanni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Giovanni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Giovanni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Giovanni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Epistola I di S. Giovanni 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ita)", () => {
		const samples = [
			"Prima lettera di Giovanni 1:1",
			"1 Giovanni 1:1",
			"1John 1:1",
			"1 Gv 1:1",
			"Primo Giovanni 1:1",
			"Primo. Giovanni 1:1",
			"Prima Giovanni 1:1",
			"Prima. Giovanni 1:1",
			"1° Giovanni 1:1",
			"1°. Giovanni 1:1",
			"1. Giovanni 1:1",
			"I Giovanni 1:1",
			"I. Giovanni 1:1",
			"Epistola I di S. Giovanni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ita)", () => {
		assert.equal(p.parse("Seconda lettera di Giovanni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Giovanni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Gv 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Secondo Giovanni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Secondo. Giovanni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Seconda Giovanni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Seconda. Giovanni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2° Giovanni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2°. Giovanni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Giovanni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Giovanni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Giovanni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Epistola II di S. Giovanni 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ita)", () => {
		const samples = [
			"Seconda lettera di Giovanni 1:1",
			"2 Giovanni 1:1",
			"2John 1:1",
			"2 Gv 1:1",
			"Secondo Giovanni 1:1",
			"Secondo. Giovanni 1:1",
			"Seconda Giovanni 1:1",
			"Seconda. Giovanni 1:1",
			"2° Giovanni 1:1",
			"2°. Giovanni 1:1",
			"2. Giovanni 1:1",
			"II Giovanni 1:1",
			"II. Giovanni 1:1",
			"Epistola II di S. Giovanni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ita)", () => {
		assert.equal(p.parse("Terza lettera di Giovanni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Giovanni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Gv 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Terzo Giovanni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Terzo. Giovanni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Terza Giovanni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Terza. Giovanni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3° Giovanni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3°. Giovanni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Giovanni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Giovanni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Giovanni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Epistola III di S. Giovanni 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ita)", () => {
		const samples = [
			"Terza lettera di Giovanni 1:1",
			"3 Giovanni 1:1",
			"3John 1:1",
			"3 Gv 1:1",
			"Terzo Giovanni 1:1",
			"Terzo. Giovanni 1:1",
			"Terza Giovanni 1:1",
			"Terza. Giovanni 1:1",
			"3° Giovanni 1:1",
			"3°. Giovanni 1:1",
			"3. Giovanni 1:1",
			"III Giovanni 1:1",
			"III. Giovanni 1:1",
			"Epistola III di S. Giovanni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ita)", () => {
		assert.equal(p.parse("Vangelo di San Giovanni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Vangelo di San. Giovanni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Vangelo di Giovanni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Vangelo di. Giovanni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Giovanni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("EVANGELO DI S. GIOVANNI 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Vangelo secondo Giovanni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Gv 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ita)", () => {
		const samples = [
			"Vangelo di San Giovanni 1:1",
			"Vangelo di San. Giovanni 1:1",
			"Vangelo di Giovanni 1:1",
			"Vangelo di. Giovanni 1:1",
			"Giovanni 1:1",
			"EVANGELO DI S. GIOVANNI 1:1",
			"Vangelo secondo Giovanni 1:1",
			"John 1:1",
			"Gv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ita)", () => {
		assert.equal(p.parse("Atti degli Apostoli 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Atti 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("At 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Fatti degli Apostoli 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ita)", () => {
		const samples = [
			"Atti degli Apostoli 1:1",
			"Acts 1:1",
			"Atti 1:1",
			"At 1:1",
			"Fatti degli Apostoli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ita)", () => {
		assert.equal(p.parse("Lettera ai Romani 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romani 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Epistola di S. Paolo a' Romani 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Epistole di S. Paolo ai Romani 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ita)", () => {
		const samples = [
			"Lettera ai Romani 1:1",
			"Romani 1:1",
			"Rom 1:1",
			"Rm 1:1",
			"Ro 1:1",
			"Epistola di S. Paolo a' Romani 1:1",
			"Epistole di S. Paolo ai Romani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ita)", () => {
		assert.equal(p.parse("Primo Corinzi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Primo. Corinzi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prima Corinzi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prima. Corinzi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1° Corinzi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1°. Corinzi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corinzi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinzi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corinzi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corinzi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prima lettera ai Corinzi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Epistola di S. Paolo I a' Corinti 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ita)", () => {
		const samples = [
			"Primo Corinzi 1:1",
			"Primo. Corinzi 1:1",
			"Prima Corinzi 1:1",
			"Prima. Corinzi 1:1",
			"1° Corinzi 1:1",
			"1°. Corinzi 1:1",
			"1 Corinzi 1:1",
			"1. Corinzi 1:1",
			"I Corinzi 1:1",
			"I. Corinzi 1:1",
			"Prima lettera ai Corinzi 1:1",
			"1 Cor 1:1",
			"1 Co 1:1",
			"1Cor 1:1",
			"Epistola di S. Paolo I a' Corinti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ita)", () => {
		assert.equal(p.parse("Secondo Corinzi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Secondo. Corinzi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Seconda Corinzi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Seconda. Corinzi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2° Corinzi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2°. Corinzi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corinzi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinzi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corinzi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corinzi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Seconda lettera ai Corinzi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Epistola di S. Paolo II a' Corinti 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ita)", () => {
		const samples = [
			"Secondo Corinzi 1:1",
			"Secondo. Corinzi 1:1",
			"Seconda Corinzi 1:1",
			"Seconda. Corinzi 1:1",
			"2° Corinzi 1:1",
			"2°. Corinzi 1:1",
			"2 Corinzi 1:1",
			"2. Corinzi 1:1",
			"II Corinzi 1:1",
			"II. Corinzi 1:1",
			"Seconda lettera ai Corinzi 1:1",
			"2 Cor 1:1",
			"2 Co 1:1",
			"2Cor 1:1",
			"Epistola di S. Paolo II a' Corinti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ita)", () => {
		assert.equal(p.parse("Lettera ai Galati 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galati 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gàlati 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Epistola di S. Paolo a' Galati 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Epistole di S. Paolo ai Galati 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ita)", () => {
		const samples = [
			"Lettera ai Galati 1:1",
			"Galati 1:1",
			"Gàlati 1:1",
			"Gal 1:1",
			"Ga 1:1",
			"Epistola di S. Paolo a' Galati 1:1",
			"Epistole di S. Paolo ai Galati 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ita)", () => {
		assert.equal(p.parse("Lettera agli Efesini 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesini 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epistola di S. Paolo agli Efesi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Lettera ai Efesini 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epistole di S. Paolo agli Efesini 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ita)", () => {
		const samples = [
			"Lettera agli Efesini 1:1",
			"Efesini 1:1",
			"Eph 1:1",
			"Ef 1:1",
			"Epistola di S. Paolo agli Efesi 1:1",
			"Lettera ai Efesini 1:1",
			"Epistole di S. Paolo agli Efesini 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ita)", () => {
		assert.equal(p.parse("Lettera ai Filippesi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filippesi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fl 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Epistola di S. Paolo a' Filippesi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Epistole di S. Paolo ai Filippesi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ita)", () => {
		const samples = [
			"Lettera ai Filippesi 1:1",
			"Filippesi 1:1",
			"Phil 1:1",
			"Fil 1:1",
			"Fl 1:1",
			"Epistola di S. Paolo a' Filippesi 1:1",
			"Epistole di S. Paolo ai Filippesi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ita)", () => {
		assert.equal(p.parse("Lettera ai Colossesi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colossesi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Cl 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Epistola di S. Paolo a' Colossesi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Epistole di S. Paolo ai Colossesi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ita)", () => {
		const samples = [
			"Lettera ai Colossesi 1:1",
			"Colossesi 1:1",
			"Col 1:1",
			"Cl 1:1",
			"Epistola di S. Paolo a' Colossesi 1:1",
			"Epistole di S. Paolo ai Colossesi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ita)", () => {
		assert.equal(p.parse("Primo Tessalonicesi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primo. Tessalonicesi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prima Tessalonicesi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prima. Tessalonicesi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1° Tessalonicesi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1°. Tessalonicesi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tessalonicesi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalonicesi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tessalonicesi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tessalonicesi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prima lettera ai Tessalonicesi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ts 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Epistola di S. Paolo I a' Tessalonicesi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Epistole di S. Paolo I ai Tessalonicesi 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ita)", () => {
		const samples = [
			"Primo Tessalonicesi 1:1",
			"Primo. Tessalonicesi 1:1",
			"Prima Tessalonicesi 1:1",
			"Prima. Tessalonicesi 1:1",
			"1° Tessalonicesi 1:1",
			"1°. Tessalonicesi 1:1",
			"1 Tessalonicesi 1:1",
			"1. Tessalonicesi 1:1",
			"I Tessalonicesi 1:1",
			"I. Tessalonicesi 1:1",
			"Prima lettera ai Tessalonicesi 1:1",
			"1Thess 1:1",
			"1 Te 1:1",
			"1 Ts 1:1",
			"Epistola di S. Paolo I a' Tessalonicesi 1:1",
			"Epistole di S. Paolo I ai Tessalonicesi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ita)", () => {
		assert.equal(p.parse("Secondo Tessalonicesi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Secondo. Tessalonicesi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Seconda Tessalonicesi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Seconda. Tessalonicesi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2° Tessalonicesi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2°. Tessalonicesi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessalonicesi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalonicesi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tessalonicesi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tessalonicesi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Seconda lettera ai Tessalonicesi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ts 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Epistola di S. Paolo II a' Tessalonicesi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Epistole di S. Paolo II ai Tessalonicesi 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ita)", () => {
		const samples = [
			"Secondo Tessalonicesi 1:1",
			"Secondo. Tessalonicesi 1:1",
			"Seconda Tessalonicesi 1:1",
			"Seconda. Tessalonicesi 1:1",
			"2° Tessalonicesi 1:1",
			"2°. Tessalonicesi 1:1",
			"2 Tessalonicesi 1:1",
			"2. Tessalonicesi 1:1",
			"II Tessalonicesi 1:1",
			"II. Tessalonicesi 1:1",
			"Seconda lettera ai Tessalonicesi 1:1",
			"2Thess 1:1",
			"2 Te 1:1",
			"2 Ts 1:1",
			"Epistola di S. Paolo II a' Tessalonicesi 1:1",
			"Epistole di S. Paolo II ai Tessalonicesi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ita)", () => {
		assert.equal(p.parse("Primo Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Primo. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prima Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prima. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1° Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1°. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prima lettera a Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Epistola di S. Paolo I a Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Epistole di S. Paolo I a Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timòteo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ita)", () => {
		const samples = [
			"Primo Timoteo 1:1",
			"Primo. Timoteo 1:1",
			"Prima Timoteo 1:1",
			"Prima. Timoteo 1:1",
			"1° Timoteo 1:1",
			"1°. Timoteo 1:1",
			"1 Timoteo 1:1",
			"1. Timoteo 1:1",
			"I Timoteo 1:1",
			"I. Timoteo 1:1",
			"Prima lettera a Timoteo 1:1",
			"1 Tim 1:1",
			"1 Ti 1:1",
			"1 Tm 1:1",
			"1Tim 1:1",
			"Epistola di S. Paolo I a Timoteo 1:1",
			"Epistole di S. Paolo I a Timoteo 1:1",
			"1 Timòteo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ita)", () => {
		assert.equal(p.parse("Secondo Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Secondo. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Seconda Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Seconda. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2° Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2°. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Seconda lettera a Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Epistola di S. Paolo II a Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Epistole di S. Paolo II a Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timòteo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ita)", () => {
		const samples = [
			"Secondo Timoteo 1:1",
			"Secondo. Timoteo 1:1",
			"Seconda Timoteo 1:1",
			"Seconda. Timoteo 1:1",
			"2° Timoteo 1:1",
			"2°. Timoteo 1:1",
			"2 Timoteo 1:1",
			"2. Timoteo 1:1",
			"II Timoteo 1:1",
			"II. Timoteo 1:1",
			"Seconda lettera a Timoteo 1:1",
			"2 Tim 1:1",
			"2 Ti 1:1",
			"2 Tm 1:1",
			"2Tim 1:1",
			"Epistola di S. Paolo II a Timoteo 1:1",
			"Epistole di S. Paolo II a Timoteo 1:1",
			"2 Timòteo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ita)", () => {
		assert.equal(p.parse("Lettera a Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tt 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Epistola di S. Paolo a Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Epistole di S. Paolo a Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ita)", () => {
		const samples = [
			"Lettera a Tito 1:1",
			"Titus 1:1",
			"Tito 1:1",
			"Tt 1:1",
			"Epistola di S. Paolo a Tito 1:1",
			"Epistole di S. Paolo a Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ita)", () => {
		assert.equal(p.parse("Lettera a Filemone 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemone 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filèmone 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fi 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Epistola di S. Paolo a Filemone 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Epistole di S. Paolo a Filemone 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ita)", () => {
		const samples = [
			"Lettera a Filemone 1:1",
			"Filemone 1:1",
			"Filèmone 1:1",
			"Phlm 1:1",
			"Fi 1:1",
			"Fm 1:1",
			"Epistola di S. Paolo a Filemone 1:1",
			"Epistole di S. Paolo a Filemone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ita)", () => {
		assert.equal(p.parse("Lettera agli Ebrei 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebrei 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Epistola agli Ebrei 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ita)", () => {
		const samples = [
			"Lettera agli Ebrei 1:1",
			"Ebrei 1:1",
			"Heb 1:1",
			"Eb 1:1",
			"Epistola agli Ebrei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ita)", () => {
		assert.equal(p.parse("Lettera di Giacomo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Giacomo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Gc 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Gm 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Epistola di S. Giacomo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ita)", () => {
		const samples = [
			"Lettera di Giacomo 1:1",
			"Giacomo 1:1",
			"Jas 1:1",
			"Gc 1:1",
			"Gm 1:1",
			"Epistola di S. Giacomo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ita)", () => {
		assert.equal(p.parse("Primo Pietro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Primo. Pietro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prima Pietro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prima. Pietro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1° Pietro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1°. Pietro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pietro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pietro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pietro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pietro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prima lettera di Pietro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Epistola I di S. Pietro 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ita)", () => {
		const samples = [
			"Primo Pietro 1:1",
			"Primo. Pietro 1:1",
			"Prima Pietro 1:1",
			"Prima. Pietro 1:1",
			"1° Pietro 1:1",
			"1°. Pietro 1:1",
			"1 Pietro 1:1",
			"1. Pietro 1:1",
			"I Pietro 1:1",
			"I. Pietro 1:1",
			"Prima lettera di Pietro 1:1",
			"1 Pt 1:1",
			"1Pet 1:1",
			"1 P 1:1",
			"Epistola I di S. Pietro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ita)", () => {
		assert.equal(p.parse("Secondo Pietro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Secondo. Pietro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Seconda Pietro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Seconda. Pietro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2° Pietro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2°. Pietro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pietro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pietro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pietro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pietro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Seconda lettera di Pietro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Epistola II di S. Pietro 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ita)", () => {
		const samples = [
			"Secondo Pietro 1:1",
			"Secondo. Pietro 1:1",
			"Seconda Pietro 1:1",
			"Seconda. Pietro 1:1",
			"2° Pietro 1:1",
			"2°. Pietro 1:1",
			"2 Pietro 1:1",
			"2. Pietro 1:1",
			"II Pietro 1:1",
			"II. Pietro 1:1",
			"Seconda lettera di Pietro 1:1",
			"2 Pt 1:1",
			"2Pet 1:1",
			"2 P 1:1",
			"Epistola II di S. Pietro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ita)", () => {
		assert.equal(p.parse("Lettera di Giuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Giuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Gd 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Epistola di S. Giuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ita)", () => {
		const samples = [
			"Lettera di Giuda 1:1",
			"Giuda 1:1",
			"Jude 1:1",
			"Gd 1:1",
			"Epistola di S. Giuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (ita)", () => {
		assert.equal(p.parse("Tobiolo 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobia 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobi 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tb 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (ita)", () => {
		const samples = [
			"Tobiolo 1:1",
			"Tobia 1:1",
			"Tobi 1:1",
			"Tob 1:1",
			"Tb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (ita)", () => {
		assert.equal(p.parse("Giuditta 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Gdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (ita)", () => {
		const samples = [
			"Giuditta 1:1",
			"Gdt 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (ita)", () => {
		assert.equal(p.parse("Baruch 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruc 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (ita)", () => {
		const samples = [
			"Baruch 1:1",
			"Baruc 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (ita)", () => {
		assert.equal(p.parse("Storia di Susanna 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susanna 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (ita)", () => {
		const samples = [
			"Storia di Susanna 1:1",
			"Susanna 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (ita)", () => {
		assert.equal(p.parse("Primo Maccabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primo. Maccabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Prima Maccabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Prima. Maccabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1° Maccabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1°. Maccabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Maccabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Maccabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Maccabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primo libro dei Maccabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mac 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (ita)", () => {
		const samples = [
			"Primo Maccabei 1:1",
			"Primo. Maccabei 1:1",
			"Prima Maccabei 1:1",
			"Prima. Maccabei 1:1",
			"1° Maccabei 1:1",
			"1°. Maccabei 1:1",
			"1 Maccabei 1:1",
			"1. Maccabei 1:1",
			"I Maccabei 1:1",
			"I. Maccabei 1:1",
			"Primo libro dei Maccabei 1:1",
			"1 Mac 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (ita)", () => {
		assert.equal(p.parse("Secondo Maccabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Secondo. Maccabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Seconda Maccabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Seconda. Maccabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2° Maccabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2°. Maccabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Maccabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Maccabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Maccabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Secondo libro dei Maccabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mac 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (ita)", () => {
		const samples = [
			"Secondo Maccabei 1:1",
			"Secondo. Maccabei 1:1",
			"Seconda Maccabei 1:1",
			"Seconda. Maccabei 1:1",
			"2° Maccabei 1:1",
			"2°. Maccabei 1:1",
			"2 Maccabei 1:1",
			"2. Maccabei 1:1",
			"II Maccabei 1:1",
			"II. Maccabei 1:1",
			"Secondo libro dei Maccabei 1:1",
			"2 Mac 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (ita)", () => {
		assert.equal(p.parse("Terzo Maccabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Terzo. Maccabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Terza Maccabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Terza. Maccabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3° Maccabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3°. Maccabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Maccabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Maccabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Maccabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Maccabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Terzo libro dei Maccabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mac 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (ita)", () => {
		const samples = [
			"Terzo Maccabei 1:1",
			"Terzo. Maccabei 1:1",
			"Terza Maccabei 1:1",
			"Terza. Maccabei 1:1",
			"3° Maccabei 1:1",
			"3°. Maccabei 1:1",
			"3 Maccabei 1:1",
			"3. Maccabei 1:1",
			"III Maccabei 1:1",
			"III. Maccabei 1:1",
			"Terzo libro dei Maccabei 1:1",
			"3 Mac 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (ita)", () => {
		assert.equal(p.parse("Quarto Maccabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Quarto. Maccabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Quarta Maccabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Quarta. Maccabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4° Maccabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4°. Maccabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Maccabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Maccabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Maccabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Maccabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Quarto libro dei Maccabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mac 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (ita)", () => {
		const samples = [
			"Quarto Maccabei 1:1",
			"Quarto. Maccabei 1:1",
			"Quarta Maccabei 1:1",
			"Quarta. Maccabei 1:1",
			"4° Maccabei 1:1",
			"4°. Maccabei 1:1",
			"4 Maccabei 1:1",
			"4. Maccabei 1:1",
			"IV Maccabei 1:1",
			"IV. Maccabei 1:1",
			"Quarto libro dei Maccabei 1:1",
			"4 Mac 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (ita)", () => {
		assert.equal(p.parse("Titus 1:1 al 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1al2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 al 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (ita)", () => {
		assert.equal(p.parse("Titus 1:1, capitoli 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 capitoli 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, capitolo 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 capitolo 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, capp. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 capp. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, capp 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 capp 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, cap. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 cap. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, cap 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 cap 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (ita)", () => {
		assert.equal(p.parse("Exod 1:1 versetto 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm versetto 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 versetti 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm versetti 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 versi 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm versi 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vv. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vv. 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vv 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vv 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 v 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm v 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (ita)", () => {
		assert.equal(p.parse("Exod 1:1 vedi anche 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 vedi anche 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vedi 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 vedi 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 cfr 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 cfr 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 e 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 e 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (ita)", () => {
		assert.equal(p.parse("Ps 3 titolo, 4:2, 5:titolo").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (ita)", () => {
		assert.equal(p.parse("Rev 3ss, 4:2ss").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","case_sensitive":"books"});
		assert.equal(p.parse("Rev 3, ecc, 4:2, ecc").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("Rev 3ecc, 4:2ecc").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ita)", () => {
		assert.deepEqual(p.parse("Lev 1 (CEI)").osis_and_translations(), [["Lev.1","CEI"]]);
		assert.deepEqual(p.parse("Lev 1 (NR2006)").osis_and_translations(), [["Lev.1","NR2006"]]);
		assert.deepEqual(p.parse("Lev 1 (NR1994)").osis_and_translations(), [["Lev.1","NR1994"]]);
		assert.deepEqual(p.parse("Lev 1 (LND)").osis_and_translations(), [["Lev.1","LND"]]);
		assert.deepEqual(p.parse("Lev 1 (NR)").osis_and_translations(), [["Lev.1","NR"]]);
		assert.deepEqual(p.parse("Lev 1 (ND)").osis_and_translations(), [["Lev.1","ND"]]);
	});
});
describe("Parser helper should handle book ranges (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ita)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Prima lettera di Giovanni al Terza lettera di Giovanni").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (ita)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (ita)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
