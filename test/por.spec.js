import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/por.js";

describe("Localized book Gen (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (por)", () => {
		assert.equal(p.parse("Génesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gênesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gén 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gên 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gn 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (por)", () => {
		const samples = [
			"Génesis 1:1",
			"Gênesis 1:1",
			"Gen 1:1",
			"Gén 1:1",
			"Gên 1:1",
			"Gn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (por)", () => {
		assert.equal(p.parse("Éxodo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Êxodo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Êxod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Êxd 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Êxo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Êx 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (por)", () => {
		const samples = [
			"Éxodo 1:1",
			"Êxodo 1:1",
			"Exod 1:1",
			"Êxod 1:1",
			"Êxd 1:1",
			"Êxo 1:1",
			"Êx 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (por)", () => {
		assert.equal(p.parse("Bel e o Dragão 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel e o dragão 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (por)", () => {
		const samples = [
			"Bel e o Dragão 1:1",
			"Bel e o dragão 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (por)", () => {
		assert.equal(p.parse("Levíticos 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levítico 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Le 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (por)", () => {
		const samples = [
			"Levíticos 1:1",
			"Levítico 1:1",
			"Lev 1:1",
			"Le 1:1",
			"Lv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (por)", () => {
		assert.equal(p.parse("Números 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Núm 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nm 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nú 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (por)", () => {
		const samples = [
			"Números 1:1",
			"Num 1:1",
			"Núm 1:1",
			"Nm 1:1",
			"Nú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (por)", () => {
		assert.equal(p.parse("Eclesiástico 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirácida 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ben Sira 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (por)", () => {
		const samples = [
			"Eclesiástico 1:1",
			"Sirácida 1:1",
			"Sir 1:1",
			"Ben Sira 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (por)", () => {
		assert.equal(p.parse("Sabedoria de Salomão 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sabedoria 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sab 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sb 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (por)", () => {
		const samples = [
			"Sabedoria de Salomão 1:1",
			"Sabedoria 1:1",
			"Sab 1:1",
			"Wis 1:1",
			"Sb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (por)", () => {
		assert.equal(p.parse("Lamentaçôes de Jeremias 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamentações de Jeremias 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamentações 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lm 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (por)", () => {
		const samples = [
			"Lamentaçôes de Jeremias 1:1",
			"Lamentações de Jeremias 1:1",
			"Lamentações 1:1",
			"Lam 1:1",
			"Lm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (por)", () => {
		assert.equal(p.parse("Carta de Jeremias 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Cart. Jer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Cart Jer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (por)", () => {
		const samples = [
			"Carta de Jeremias 1:1",
			"Cart. Jer 1:1",
			"Cart Jer 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (por)", () => {
		assert.equal(p.parse("Apocalipse de São João 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalipse de João 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalipse 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apoc 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apc 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (por)", () => {
		const samples = [
			"Apocalipse de São João 1:1",
			"Apocalipse de João 1:1",
			"Apocalipse 1:1",
			"Apoc 1:1",
			"Apc 1:1",
			"Rev 1:1",
			"Ap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (por)", () => {
		assert.equal(p.parse("Prece de Manassés 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Pr Man 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (por)", () => {
		const samples = [
			"Prece de Manassés 1:1",
			"Pr Man 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (por)", () => {
		assert.equal(p.parse("Deuteronómio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronômio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deu 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dt 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (por)", () => {
		const samples = [
			"Deuteronómio 1:1",
			"Deuteronômio 1:1",
			"Deut 1:1",
			"Deu 1:1",
			"Dt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (por)", () => {
		assert.equal(p.parse("Josué 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Js 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (por)", () => {
		const samples = [
			"Josué 1:1",
			"Josh 1:1",
			"Jos 1:1",
			"Js 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (por)", () => {
		assert.equal(p.parse("Juízes 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Juíz 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jz 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (por)", () => {
		const samples = [
			"Juízes 1:1",
			"Judg 1:1",
			"Juíz 1:1",
			"Jz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (por)", () => {
		assert.equal(p.parse("Rute 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rt 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (por)", () => {
		const samples = [
			"Rute 1:1",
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
describe("Localized book 2Esd (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (por)", () => {
		assert.equal(p.parse("2 Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Es 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Segunda Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Segunda. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Segundo Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Segundo. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2a Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2a. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2o Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2o. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Esdras 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (por)", () => {
		const samples = [
			"2 Esdras 1:1",
			"2 Esd 1:1",
			"2 Es 1:1",
			"2Esd 1:1",
			"Segunda Esdras 1:1",
			"Segunda. Esdras 1:1",
			"Segundo Esdras 1:1",
			"Segundo. Esdras 1:1",
			"2. Esdras 1:1",
			"2a Esdras 1:1",
			"2a. Esdras 1:1",
			"2o Esdras 1:1",
			"2o. Esdras 1:1",
			"II Esdras 1:1",
			"II. Esdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (por)", () => {
		assert.equal(p.parse("1 Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Es 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Primeira Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Primeira. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Primeiro Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Primeiro. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1a Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1a. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1o Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1o. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Esdras 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (por)", () => {
		const samples = [
			"1 Esdras 1:1",
			"1 Esd 1:1",
			"1 Es 1:1",
			"1Esd 1:1",
			"Primeira Esdras 1:1",
			"Primeira. Esdras 1:1",
			"Primeiro Esdras 1:1",
			"Primeiro. Esdras 1:1",
			"1. Esdras 1:1",
			"1a Esdras 1:1",
			"1a. Esdras 1:1",
			"1o Esdras 1:1",
			"1o. Esdras 1:1",
			"I Esdras 1:1",
			"I. Esdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (por)", () => {
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esdr 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ed 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (por)", () => {
		const samples = [
			"Esdras 1:1",
			"Esdr 1:1",
			"Ezra 1:1",
			"Esd 1:1",
			"Ed 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (por)", () => {
		assert.equal(p.parse("Isaías 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (por)", () => {
		const samples = [
			"Isaías 1:1",
			"Isa 1:1",
			"Is 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (por)", () => {
		assert.equal(p.parse("Primeira Reinos 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primeira. Reinos 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primeiro Reinos 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primeiro. Reinos 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Reinos 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Reinos 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1a Reinos 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1a. Reinos 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1o Reinos 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1o. Reinos 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Reinos 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Reinos 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primeira Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primeira. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primeiro Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primeiro. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1a Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1a. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1o Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1o. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sm 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 S 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (por)", () => {
		const samples = [
			"Primeira Reinos 1:1",
			"Primeira. Reinos 1:1",
			"Primeiro Reinos 1:1",
			"Primeiro. Reinos 1:1",
			"1 Reinos 1:1",
			"1. Reinos 1:1",
			"1a Reinos 1:1",
			"1a. Reinos 1:1",
			"1o Reinos 1:1",
			"1o. Reinos 1:1",
			"I Reinos 1:1",
			"I. Reinos 1:1",
			"Primeira Samuel 1:1",
			"Primeira. Samuel 1:1",
			"Primeiro Samuel 1:1",
			"Primeiro. Samuel 1:1",
			"1 Samuel 1:1",
			"1. Samuel 1:1",
			"1a Samuel 1:1",
			"1a. Samuel 1:1",
			"1o Samuel 1:1",
			"1o. Samuel 1:1",
			"I Samuel 1:1",
			"I. Samuel 1:1",
			"1 Sam 1:1",
			"1 Sm 1:1",
			"1 Sa 1:1",
			"1Sam 1:1",
			"1 S 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (por)", () => {
		assert.equal(p.parse("Segunda Reinos 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Segunda. Reinos 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Segundo Reinos 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Segundo. Reinos 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Reinos 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Reinos 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2a Reinos 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2a. Reinos 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2o Reinos 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2o. Reinos 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Reinos 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Reinos 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Segunda Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Segunda. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Segundo Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Segundo. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2a Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2a. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2o Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2o. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sm 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 S 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (por)", () => {
		const samples = [
			"Segunda Reinos 1:1",
			"Segunda. Reinos 1:1",
			"Segundo Reinos 1:1",
			"Segundo. Reinos 1:1",
			"2 Reinos 1:1",
			"2. Reinos 1:1",
			"2a Reinos 1:1",
			"2a. Reinos 1:1",
			"2o Reinos 1:1",
			"2o. Reinos 1:1",
			"II Reinos 1:1",
			"II. Reinos 1:1",
			"Segunda Samuel 1:1",
			"Segunda. Samuel 1:1",
			"Segundo Samuel 1:1",
			"Segundo. Samuel 1:1",
			"2 Samuel 1:1",
			"2. Samuel 1:1",
			"2a Samuel 1:1",
			"2a. Samuel 1:1",
			"2o Samuel 1:1",
			"2o. Samuel 1:1",
			"II Samuel 1:1",
			"II. Samuel 1:1",
			"2 Sam 1:1",
			"2 Sm 1:1",
			"2 Sa 1:1",
			"2Sam 1:1",
			"2 S 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (por)", () => {
		assert.equal(p.parse("Terceira Reinos 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Terceira. Reinos 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Terceiro Reinos 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Terceiro. Reinos 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Reinos 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Reinos 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3a Reinos 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3a. Reinos 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3o Reinos 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3o. Reinos 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III Reinos 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III. Reinos 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Primeira Reis 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Primeira. Reis 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Primeiro Reis 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Primeiro. Reis 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Reis 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Reis 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1a Reis 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1a. Reis 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1o Reis 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1o. Reis 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Reis 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Reis 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Re 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Rs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 R 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (por)", () => {
		const samples = [
			"Terceira Reinos 1:1",
			"Terceira. Reinos 1:1",
			"Terceiro Reinos 1:1",
			"Terceiro. Reinos 1:1",
			"3 Reinos 1:1",
			"3. Reinos 1:1",
			"3a Reinos 1:1",
			"3a. Reinos 1:1",
			"3o Reinos 1:1",
			"3o. Reinos 1:1",
			"III Reinos 1:1",
			"III. Reinos 1:1",
			"Primeira Reis 1:1",
			"Primeira. Reis 1:1",
			"Primeiro Reis 1:1",
			"Primeiro. Reis 1:1",
			"1 Reis 1:1",
			"1. Reis 1:1",
			"1a Reis 1:1",
			"1a. Reis 1:1",
			"1o Reis 1:1",
			"1o. Reis 1:1",
			"I Reis 1:1",
			"I. Reis 1:1",
			"1 Re 1:1",
			"1 Rs 1:1",
			"1Kgs 1:1",
			"1 R 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (por)", () => {
		assert.equal(p.parse("Quarta Reinos 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Quarta. Reinos 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Quarto Reinos 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Quarto. Reinos 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Reinos 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Reinos 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4a Reinos 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4a. Reinos 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4o Reinos 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4o. Reinos 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV Reinos 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV. Reinos 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Segunda Reis 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Segunda. Reis 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Segundo Reis 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Segundo. Reis 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Reis 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Reis 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2a Reis 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2a. Reis 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2o Reis 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2o. Reis 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Reis 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Reis 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Re 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Rs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 R 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (por)", () => {
		const samples = [
			"Quarta Reinos 1:1",
			"Quarta. Reinos 1:1",
			"Quarto Reinos 1:1",
			"Quarto. Reinos 1:1",
			"4 Reinos 1:1",
			"4. Reinos 1:1",
			"4a Reinos 1:1",
			"4a. Reinos 1:1",
			"4o Reinos 1:1",
			"4o. Reinos 1:1",
			"IV Reinos 1:1",
			"IV. Reinos 1:1",
			"Segunda Reis 1:1",
			"Segunda. Reis 1:1",
			"Segundo Reis 1:1",
			"Segundo. Reis 1:1",
			"2 Reis 1:1",
			"2. Reis 1:1",
			"2a Reis 1:1",
			"2a. Reis 1:1",
			"2o Reis 1:1",
			"2o. Reis 1:1",
			"II Reis 1:1",
			"II. Reis 1:1",
			"2 Re 1:1",
			"2 Rs 1:1",
			"2Kgs 1:1",
			"2 R 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (por)", () => {
		assert.equal(p.parse("Primeira Crônicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Primeira. Crônicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Primeiro Crônicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Primeiro. Crônicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Crônicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Crônicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1a Crônicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1a. Crônicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1o Crônicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1o. Crônicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Crônicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Crônicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Crôn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Crô 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Cr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Crónicas 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (por)", () => {
		const samples = [
			"Primeira Crônicas 1:1",
			"Primeira. Crônicas 1:1",
			"Primeiro Crônicas 1:1",
			"Primeiro. Crônicas 1:1",
			"1 Crônicas 1:1",
			"1. Crônicas 1:1",
			"1a Crônicas 1:1",
			"1a. Crônicas 1:1",
			"1o Crônicas 1:1",
			"1o. Crônicas 1:1",
			"I Crônicas 1:1",
			"I. Crônicas 1:1",
			"1 Crôn 1:1",
			"1 Crô 1:1",
			"1 Cr 1:1",
			"1Chr 1:1",
			"1 Crónicas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (por)", () => {
		assert.equal(p.parse("Segunda Crônicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Segunda. Crônicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Segundo Crônicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Segundo. Crônicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Crônicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Crônicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2a Crônicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2a. Crônicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2o Crônicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2o. Crônicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Crônicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Crônicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Crôn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Crô 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Cr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Crónicas 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (por)", () => {
		const samples = [
			"Segunda Crônicas 1:1",
			"Segunda. Crônicas 1:1",
			"Segundo Crônicas 1:1",
			"Segundo. Crônicas 1:1",
			"2 Crônicas 1:1",
			"2. Crônicas 1:1",
			"2a Crônicas 1:1",
			"2a. Crônicas 1:1",
			"2o Crônicas 1:1",
			"2o. Crônicas 1:1",
			"II Crônicas 1:1",
			"II. Crônicas 1:1",
			"2 Crôn 1:1",
			"2 Crô 1:1",
			"2 Cr 1:1",
			"2Chr 1:1",
			"2 Crónicas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (por)", () => {
		assert.equal(p.parse("Neemias 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Ne 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (por)", () => {
		const samples = [
			"Neemias 1:1",
			"Neh 1:1",
			"Ne 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (por)", () => {
		assert.equal(p.parse("Ester (Grega) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester (grega) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester Grega 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester grega 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Est (Gr) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester Grego 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (por)", () => {
		const samples = [
			"Ester (Grega) 1:1",
			"Ester (grega) 1:1",
			"Ester Grega 1:1",
			"Ester grega 1:1",
			"Est (Gr) 1:1",
			"GkEsth 1:1",
			"Ester Grego 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (por)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Et 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (por)", () => {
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
describe("Localized book Job (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (por)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jó 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (por)", () => {
		const samples = [
			"Job 1:1",
			"Jó 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (por)", () => {
		assert.equal(p.parse("Salmo de Azarias 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Sal Azar 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (por)", () => {
		const samples = [
			"Salmo de Azarias 1:1",
			"Sal Azar 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (por)", () => {
		assert.equal(p.parse("Salmos 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sal 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sl 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (por)", () => {
		const samples = [
			"Salmos 1:1",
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
describe("Localized book Prov (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (por)", () => {
		assert.equal(p.parse("Provérbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prv 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pro 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pr 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pv 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (por)", () => {
		const samples = [
			"Provérbios 1:1",
			"Prov 1:1",
			"Prv 1:1",
			"Pro 1:1",
			"Pr 1:1",
			"Pv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (por)", () => {
		assert.equal(p.parse("Eclesiastes 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Coélet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ec 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (por)", () => {
		const samples = [
			"Eclesiastes 1:1",
			"Coélet 1:1",
			"Eccl 1:1",
			"Ecl 1:1",
			"Ec 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (por)", () => {
		assert.equal(p.parse("Cântico dos Três Jovens 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Cântico dos 3 Jovens 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("C3J 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (por)", () => {
		const samples = [
			"Cântico dos Três Jovens 1:1",
			"Cântico dos 3 Jovens 1:1",
			"SgThree 1:1",
			"C3J 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (por)", () => {
		assert.equal(p.parse("Cânticos dos Cânticos 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cântico dos Cânticos 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantares de Salomão 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cântico Superlativo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cântico de Salomão 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantares 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cânticos 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cânt 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cnt 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ct 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cântico 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (por)", () => {
		const samples = [
			"Cânticos dos Cânticos 1:1",
			"Cântico dos Cânticos 1:1",
			"Cantares de Salomão 1:1",
			"Cântico Superlativo 1:1",
			"Cântico de Salomão 1:1",
			"Cantares 1:1",
			"Cânticos 1:1",
			"Cânt 1:1",
			"Song 1:1",
			"Cnt 1:1",
			"Ct 1:1",
			"Cântico 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (por)", () => {
		assert.equal(p.parse("Jeremias 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Je 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jr 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (por)", () => {
		const samples = [
			"Jeremias 1:1",
			"Jer 1:1",
			"Je 1:1",
			"Jr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (por)", () => {
		assert.equal(p.parse("Ezequiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezeq 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (por)", () => {
		const samples = [
			"Ezequiel 1:1",
			"Ezek 1:1",
			"Ezeq 1:1",
			"Eze 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (por)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Da 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dn 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (por)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
			"Da 1:1",
			"Dn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (por)", () => {
		assert.equal(p.parse("Oséias 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Os 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oséas 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (por)", () => {
		const samples = [
			"Oséias 1:1",
			"Hos 1:1",
			"Os 1:1",
			"Oséas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (por)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (por)", () => {
		const samples = [
			"Joel 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (por)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amós 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (por)", () => {
		const samples = [
			"Amos 1:1",
			"Amós 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (por)", () => {
		assert.equal(p.parse("Obadias 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdias 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (por)", () => {
		const samples = [
			"Obadias 1:1",
			"Abdias 1:1",
			"Obad 1:1",
			"Abd 1:1",
			"Obd 1:1",
			"Oba 1:1",
			"Ob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (por)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (por)", () => {
		const samples = [
			"Jonah 1:1",
			"Jonas 1:1",
			"Jon 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (por)", () => {
		assert.equal(p.parse("Miquéias 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miq 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mq 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miquéas 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (por)", () => {
		const samples = [
			"Miquéias 1:1",
			"Miq 1:1",
			"Mic 1:1",
			"Mq 1:1",
			"Miquéas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (por)", () => {
		assert.equal(p.parse("Naum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Na 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naúm 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (por)", () => {
		const samples = [
			"Naum 1:1",
			"Nah 1:1",
			"Na 1:1",
			"Naúm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (por)", () => {
		assert.equal(p.parse("Habacuque 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habacuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hc 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (por)", () => {
		const samples = [
			"Habacuque 1:1",
			"Habacuc 1:1",
			"Hab 1:1",
			"Hc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (por)", () => {
		assert.equal(p.parse("Sofonias 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sf 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (por)", () => {
		const samples = [
			"Sofonias 1:1",
			"Zeph 1:1",
			"Sof 1:1",
			"Sf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (por)", () => {
		assert.equal(p.parse("Ageu 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (por)", () => {
		const samples = [
			"Ageu 1:1",
			"Hag 1:1",
			"Ag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (por)", () => {
		assert.equal(p.parse("Zacarias 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zac 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zc 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (por)", () => {
		const samples = [
			"Zacarias 1:1",
			"Zech 1:1",
			"Zac 1:1",
			"Zc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (por)", () => {
		assert.equal(p.parse("Malaquias 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Ml 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (por)", () => {
		const samples = [
			"Malaquias 1:1",
			"Mal 1:1",
			"Ml 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (por)", () => {
		assert.equal(p.parse("Mateus 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (por)", () => {
		const samples = [
			"Mateus 1:1",
			"Matt 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (por)", () => {
		assert.equal(p.parse("Primeira Macabeus 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primeira. Macabeus 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primeiro Macabeus 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primeiro. Macabeus 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Macabeus 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Macabeus 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1a Macabeus 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1a. Macabeus 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Macabeus 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Macabeus 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Macabeus 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Macabeus 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mac 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 M 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (por)", () => {
		const samples = [
			"Primeira Macabeus 1:1",
			"Primeira. Macabeus 1:1",
			"Primeiro Macabeus 1:1",
			"Primeiro. Macabeus 1:1",
			"1 Macabeus 1:1",
			"1. Macabeus 1:1",
			"1a Macabeus 1:1",
			"1a. Macabeus 1:1",
			"1o Macabeus 1:1",
			"1o. Macabeus 1:1",
			"I Macabeus 1:1",
			"I. Macabeus 1:1",
			"1 Mac 1:1",
			"1Macc 1:1",
			"1 Mc 1:1",
			"1 M 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (por)", () => {
		assert.equal(p.parse("Segunda Macabeus 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segunda. Macabeus 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Macabeus 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Macabeus 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Macabeus 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Macabeus 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2a Macabeus 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2a. Macabeus 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Macabeus 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Macabeus 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Macabeus 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Macabeus 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mac 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 M 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (por)", () => {
		const samples = [
			"Segunda Macabeus 1:1",
			"Segunda. Macabeus 1:1",
			"Segundo Macabeus 1:1",
			"Segundo. Macabeus 1:1",
			"2 Macabeus 1:1",
			"2. Macabeus 1:1",
			"2a Macabeus 1:1",
			"2a. Macabeus 1:1",
			"2o Macabeus 1:1",
			"2o. Macabeus 1:1",
			"II Macabeus 1:1",
			"II. Macabeus 1:1",
			"2 Mac 1:1",
			"2Macc 1:1",
			"2 Mc 1:1",
			"2 M 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (por)", () => {
		assert.equal(p.parse("Terceira Macabeus 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Terceira. Macabeus 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Terceiro Macabeus 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Terceiro. Macabeus 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Macabeus 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Macabeus 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3a Macabeus 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3a. Macabeus 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Macabeus 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Macabeus 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Macabeus 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Macabeus 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mac 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mc 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 M 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (por)", () => {
		const samples = [
			"Terceira Macabeus 1:1",
			"Terceira. Macabeus 1:1",
			"Terceiro Macabeus 1:1",
			"Terceiro. Macabeus 1:1",
			"3 Macabeus 1:1",
			"3. Macabeus 1:1",
			"3a Macabeus 1:1",
			"3a. Macabeus 1:1",
			"3o Macabeus 1:1",
			"3o. Macabeus 1:1",
			"III Macabeus 1:1",
			"III. Macabeus 1:1",
			"3 Mac 1:1",
			"3Macc 1:1",
			"3 Mc 1:1",
			"3 M 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (por)", () => {
		assert.equal(p.parse("Quarta Macabeus 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Quarta. Macabeus 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Quarto Macabeus 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Quarto. Macabeus 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Macabeus 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Macabeus 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4a Macabeus 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4a. Macabeus 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Macabeus 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Macabeus 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Macabeus 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Macabeus 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mac 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mc 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 M 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (por)", () => {
		const samples = [
			"Quarta Macabeus 1:1",
			"Quarta. Macabeus 1:1",
			"Quarto Macabeus 1:1",
			"Quarto. Macabeus 1:1",
			"4 Macabeus 1:1",
			"4. Macabeus 1:1",
			"4a Macabeus 1:1",
			"4a. Macabeus 1:1",
			"4o Macabeus 1:1",
			"4o. Macabeus 1:1",
			"IV Macabeus 1:1",
			"IV. Macabeus 1:1",
			"4 Mac 1:1",
			"4Macc 1:1",
			"4 Mc 1:1",
			"4 M 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (por)", () => {
		assert.equal(p.parse("Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (por)", () => {
		const samples = [
			"Marcos 1:1",
			"Mark 1:1",
			"Mrc 1:1",
			"Mc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (por)", () => {
		assert.equal(p.parse("Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (por)", () => {
		const samples = [
			"Lucas 1:1",
			"Luke 1:1",
			"Luc 1:1",
			"Lc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (por)", () => {
		assert.equal(p.parse("1 João 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jo 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 J 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primeira João 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primeira. João 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primeiro João 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primeiro. João 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. João 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1a João 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1a. João 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o João 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o. João 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I João 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. João 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (por)", () => {
		const samples = [
			"1 João 1:1",
			"1John 1:1",
			"1 Jo 1:1",
			"1 J 1:1",
			"Primeira João 1:1",
			"Primeira. João 1:1",
			"Primeiro João 1:1",
			"Primeiro. João 1:1",
			"1. João 1:1",
			"1a João 1:1",
			"1a. João 1:1",
			"1o João 1:1",
			"1o. João 1:1",
			"I João 1:1",
			"I. João 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (por)", () => {
		assert.equal(p.parse("2 João 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jo 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 J 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segunda João 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segunda. João 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo João 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo. João 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. João 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2a João 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2a. João 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o João 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o. João 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II João 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. João 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (por)", () => {
		const samples = [
			"2 João 1:1",
			"2John 1:1",
			"2 Jo 1:1",
			"2 J 1:1",
			"Segunda João 1:1",
			"Segunda. João 1:1",
			"Segundo João 1:1",
			"Segundo. João 1:1",
			"2. João 1:1",
			"2a João 1:1",
			"2a. João 1:1",
			"2o João 1:1",
			"2o. João 1:1",
			"II João 1:1",
			"II. João 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (por)", () => {
		assert.equal(p.parse("3 João 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jo 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 J 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Terceira João 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Terceira. João 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Terceiro João 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Terceiro. João 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. João 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3a João 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3a. João 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o João 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o. João 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III João 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. João 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (por)", () => {
		const samples = [
			"3 João 1:1",
			"3John 1:1",
			"3 Jo 1:1",
			"3 J 1:1",
			"Terceira João 1:1",
			"Terceira. João 1:1",
			"Terceiro João 1:1",
			"Terceiro. João 1:1",
			"3. João 1:1",
			"3a João 1:1",
			"3a. João 1:1",
			"3o João 1:1",
			"3o. João 1:1",
			"III João 1:1",
			"III. João 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (por)", () => {
		assert.equal(p.parse("João 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jo 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (por)", () => {
		const samples = [
			"João 1:1",
			"John 1:1",
			"Jo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (por)", () => {
		assert.equal(p.parse("Atos dos Apóstolos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Atos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("At 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Actos 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (por)", () => {
		const samples = [
			"Atos dos Apóstolos 1:1",
			"Acts 1:1",
			"Atos 1:1",
			"At 1:1",
			"Actos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (por)", () => {
		assert.equal(p.parse("Romanos 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (por)", () => {
		const samples = [
			"Romanos 1:1",
			"Rom 1:1",
			"Ro 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (por)", () => {
		assert.equal(p.parse("Primeira Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Primeira. Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Primeiro Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Primeiro. Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1a Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1a. Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1o Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1o. Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (por)", () => {
		const samples = [
			"Primeira Coríntios 1:1",
			"Primeira. Coríntios 1:1",
			"Primeiro Coríntios 1:1",
			"Primeiro. Coríntios 1:1",
			"1 Coríntios 1:1",
			"1. Coríntios 1:1",
			"1a Coríntios 1:1",
			"1a. Coríntios 1:1",
			"1o Coríntios 1:1",
			"1o. Coríntios 1:1",
			"I Coríntios 1:1",
			"I. Coríntios 1:1",
			"1 Cor 1:1",
			"1 Co 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (por)", () => {
		assert.equal(p.parse("Segunda Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Segunda. Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Segundo Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Segundo. Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2a Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2a. Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2o Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2o. Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (por)", () => {
		const samples = [
			"Segunda Coríntios 1:1",
			"Segunda. Coríntios 1:1",
			"Segundo Coríntios 1:1",
			"Segundo. Coríntios 1:1",
			"2 Coríntios 1:1",
			"2. Coríntios 1:1",
			"2a Coríntios 1:1",
			"2a. Coríntios 1:1",
			"2o Coríntios 1:1",
			"2o. Coríntios 1:1",
			"II Coríntios 1:1",
			"II. Coríntios 1:1",
			"2 Cor 1:1",
			"2 Co 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (por)", () => {
		assert.equal(p.parse("Gálatas 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gál 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (por)", () => {
		const samples = [
			"Gálatas 1:1",
			"Gal 1:1",
			"Gál 1:1",
			"Gl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (por)", () => {
		assert.equal(p.parse("Efésios 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (por)", () => {
		const samples = [
			"Efésios 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (por)", () => {
		assert.equal(p.parse("Filipenses 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fl 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (por)", () => {
		const samples = [
			"Filipenses 1:1",
			"Phil 1:1",
			"Fil 1:1",
			"Fl 1:1",
			"Fp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (por)", () => {
		assert.equal(p.parse("Colossenses 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Cl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (por)", () => {
		const samples = [
			"Colossenses 1:1",
			"Col 1:1",
			"Cl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (por)", () => {
		assert.equal(p.parse("Primeira Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primeira. Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primeiro Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primeiro. Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1a Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1a. Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1o Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1o. Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ts 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (por)", () => {
		const samples = [
			"Primeira Tessalonicenses 1:1",
			"Primeira. Tessalonicenses 1:1",
			"Primeiro Tessalonicenses 1:1",
			"Primeiro. Tessalonicenses 1:1",
			"1 Tessalonicenses 1:1",
			"1. Tessalonicenses 1:1",
			"1a Tessalonicenses 1:1",
			"1a. Tessalonicenses 1:1",
			"1o Tessalonicenses 1:1",
			"1o. Tessalonicenses 1:1",
			"I Tessalonicenses 1:1",
			"I. Tessalonicenses 1:1",
			"1 Tess 1:1",
			"1Thess 1:1",
			"1 Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (por)", () => {
		assert.equal(p.parse("Segunda Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Segunda. Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Segundo Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Segundo. Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2a Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2a. Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2o Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2o. Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ts 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessalonicences 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (por)", () => {
		const samples = [
			"Segunda Tessalonicenses 1:1",
			"Segunda. Tessalonicenses 1:1",
			"Segundo Tessalonicenses 1:1",
			"Segundo. Tessalonicenses 1:1",
			"2 Tessalonicenses 1:1",
			"2. Tessalonicenses 1:1",
			"2a Tessalonicenses 1:1",
			"2a. Tessalonicenses 1:1",
			"2o Tessalonicenses 1:1",
			"2o. Tessalonicenses 1:1",
			"II Tessalonicenses 1:1",
			"II. Tessalonicenses 1:1",
			"2 Tess 1:1",
			"2Thess 1:1",
			"2 Ts 1:1",
			"2 Tessalonicences 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (por)", () => {
		assert.equal(p.parse("Primeira Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Primeira. Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Primeiro Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Primeiro. Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1a Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1a. Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1o Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1o. Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (por)", () => {
		const samples = [
			"Primeira Timóteo 1:1",
			"Primeira. Timóteo 1:1",
			"Primeiro Timóteo 1:1",
			"Primeiro. Timóteo 1:1",
			"1 Timóteo 1:1",
			"1. Timóteo 1:1",
			"1a Timóteo 1:1",
			"1a. Timóteo 1:1",
			"1o Timóteo 1:1",
			"1o. Timóteo 1:1",
			"I Timóteo 1:1",
			"I. Timóteo 1:1",
			"1 Tim 1:1",
			"1 Ti 1:1",
			"1 Tm 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (por)", () => {
		assert.equal(p.parse("Segunda Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Segunda. Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Segundo Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Segundo. Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2a Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2a. Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2o Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2o. Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (por)", () => {
		const samples = [
			"Segunda Timóteo 1:1",
			"Segunda. Timóteo 1:1",
			"Segundo Timóteo 1:1",
			"Segundo. Timóteo 1:1",
			"2 Timóteo 1:1",
			"2. Timóteo 1:1",
			"2a Timóteo 1:1",
			"2a. Timóteo 1:1",
			"2o Timóteo 1:1",
			"2o. Timóteo 1:1",
			"II Timóteo 1:1",
			"II. Timóteo 1:1",
			"2 Tim 1:1",
			"2 Ti 1:1",
			"2 Tm 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (por)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tt 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titos 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (por)", () => {
		const samples = [
			"Titus 1:1",
			"Tito 1:1",
			"Tit 1:1",
			"Tt 1:1",
			"Titos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (por)", () => {
		assert.equal(p.parse("Filemom 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filémon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flmn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fmn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimone 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (por)", () => {
		const samples = [
			"Filemom 1:1",
			"Filémon 1:1",
			"Flmn 1:1",
			"Phlm 1:1",
			"Flm 1:1",
			"Fmn 1:1",
			"Fm 1:1",
			"Filimone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (por)", () => {
		assert.equal(p.parse("Hebreus 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (por)", () => {
		const samples = [
			"Hebreus 1:1",
			"Heb 1:1",
			"Hb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (por)", () => {
		assert.equal(p.parse("Tiago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tg 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (por)", () => {
		const samples = [
			"Tiago 1:1",
			"Jas 1:1",
			"Tg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (por)", () => {
		assert.equal(p.parse("Primeira Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Primeira. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Primeiro Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Primeiro. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1a Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1a. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1o Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1o. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Ped 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (por)", () => {
		const samples = [
			"Primeira Pedro 1:1",
			"Primeira. Pedro 1:1",
			"Primeiro Pedro 1:1",
			"Primeiro. Pedro 1:1",
			"1 Pedro 1:1",
			"1. Pedro 1:1",
			"1a Pedro 1:1",
			"1a. Pedro 1:1",
			"1o Pedro 1:1",
			"1o. Pedro 1:1",
			"I Pedro 1:1",
			"I. Pedro 1:1",
			"1 Ped 1:1",
			"1 Pe 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (por)", () => {
		assert.equal(p.parse("Segunda Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Segunda. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Segundo Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Segundo. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2a Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2a. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2o Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2o. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Ped 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (por)", () => {
		const samples = [
			"Segunda Pedro 1:1",
			"Segunda. Pedro 1:1",
			"Segundo Pedro 1:1",
			"Segundo. Pedro 1:1",
			"2 Pedro 1:1",
			"2. Pedro 1:1",
			"2a Pedro 1:1",
			"2a. Pedro 1:1",
			"2o Pedro 1:1",
			"2o. Pedro 1:1",
			"II Pedro 1:1",
			"II. Pedro 1:1",
			"2 Ped 1:1",
			"2 Pe 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (por)", () => {
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (por)", () => {
		const samples = [
			"Judas 1:1",
			"Jude 1:1",
			"Jud 1:1",
			"Jd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (por)", () => {
		assert.equal(p.parse("Tobias 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (por)", () => {
		const samples = [
			"Tobias 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (por)", () => {
		assert.equal(p.parse("Judite 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (por)", () => {
		const samples = [
			"Judite 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (por)", () => {
		assert.equal(p.parse("Baruque 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruc 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruk 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (por)", () => {
		const samples = [
			"Baruque 1:1",
			"Baruc 1:1",
			"Baruk 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (por)", () => {
		assert.equal(p.parse("História de Susana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (por)", () => {
		const samples = [
			"História de Susana 1:1",
			"Susana 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (por)", () => {
		assert.equal(p.parse("Titus 1:1 á 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1á2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 á 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (por)", () => {
		assert.equal(p.parse("Titus 1:1, capítulos 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 capítulos 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, capítulo 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 capítulo 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, caps. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 caps. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, caps 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 caps 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, cap. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 cap. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, cap 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 cap 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (por)", () => {
		assert.equal(p.parse("Exod 1:1 versículos 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm versículos 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 versículo 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm versículo 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vers. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vers. 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vers 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vers 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 ver. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm ver. 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 ver 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm ver 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (por)", () => {
		assert.equal(p.parse("Exod 1:1 e 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 e 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (por)", () => {
		assert.equal(p.parse("Ps 3 título, 4:2, 5:título").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (por)", () => {
		assert.equal(p.parse("Rev 3e sig., 4:2e sig.").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
		assert.equal(p.parse("Rev 3e sig, 4:2e sig").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (por)", () => {
		assert.deepEqual(p.parse("Lev 1 (NVI)").osis_and_translations(), [["Lev.1","NVI"]]);
		assert.deepEqual(p.parse("Lev 1 (JFA)").osis_and_translations(), [["Lev.1","JFA"]]);
		assert.deepEqual(p.parse("Lev 1 (BPT)").osis_and_translations(), [["Lev.1","BPT"]]);
	});
});
describe("Parser helper should handle book ranges (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (por)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 João á 3 João").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (por)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (por)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
