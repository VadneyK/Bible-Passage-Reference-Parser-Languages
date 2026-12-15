import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/fra.js";

describe("Localized book Gen (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (fra)", () => {
		assert.equal(p.parse("Genèse 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ge 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gn 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (fra)", () => {
		const samples = [
			"Genèse 1:1",
			"Gen 1:1",
			"Ge 1:1",
			"Gn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (fra)", () => {
		assert.equal(p.parse("Exode 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ex 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (fra)", () => {
		const samples = [
			"Exode 1:1",
			"Exod 1:1",
			"Exo 1:1",
			"Ex 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (fra)", () => {
		assert.equal(p.parse("Bel et le Serpent 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel et le serpent 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel et le Dragon 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel et le dragon 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (fra)", () => {
		const samples = [
			"Bel et le Serpent 1:1",
			"Bel et le serpent 1:1",
			"Bel et le Dragon 1:1",
			"Bel et le dragon 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (fra)", () => {
		assert.equal(p.parse("Lévitique 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lév 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lv 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lé 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (fra)", () => {
		const samples = [
			"Lévitique 1:1",
			"Lev 1:1",
			"Lév 1:1",
			"Lv 1:1",
			"Lé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (fra)", () => {
		assert.equal(p.parse("Nombres 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nomb 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nom 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nb 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nm 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("No 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (fra)", () => {
		const samples = [
			"Nombres 1:1",
			"Nomb 1:1",
			"Nom 1:1",
			"Num 1:1",
			"Nb 1:1",
			"Nm 1:1",
			"No 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (fra)", () => {
		assert.equal(p.parse("La Sagesse de Ben Sira 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sagesse de Ben Sira 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ecclésiastique 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Siracide 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Si 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Le Siracide 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (fra)", () => {
		const samples = [
			"La Sagesse de Ben Sira 1:1",
			"Sagesse de Ben Sira 1:1",
			"Ecclésiastique 1:1",
			"Siracide 1:1",
			"Sir 1:1",
			"Si 1:1",
			"Le Siracide 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (fra)", () => {
		assert.equal(p.parse("Sagesse de Salomon 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sagesse 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sg 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (fra)", () => {
		const samples = [
			"Sagesse de Salomon 1:1",
			"Sagesse 1:1",
			"Wis 1:1",
			"Sg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (fra)", () => {
		assert.equal(p.parse("Lamentations de Jérémie 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamentations 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("La 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lm 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (fra)", () => {
		const samples = [
			"Lamentations de Jérémie 1:1",
			"Lamentations 1:1",
			"Lam 1:1",
			"La 1:1",
			"Lm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (fra)", () => {
		assert.equal(p.parse("Épître de Jérémie 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Ép. Jérémie 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Ép Jérémie 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Ép. Jér 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Ép Jér 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Ep Jér 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Lettre de Jérémie 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (fra)", () => {
		const samples = [
			"Épître de Jérémie 1:1",
			"Ép. Jérémie 1:1",
			"Ép Jérémie 1:1",
			"Ép. Jér 1:1",
			"Ép Jér 1:1",
			"Ep Jér 1:1",
			"EpJer 1:1",
			"Lettre de Jérémie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (fra)", () => {
		assert.equal(p.parse("Apocalypse de Jean 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalypse 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apoc 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apc 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (fra)", () => {
		const samples = [
			"Apocalypse de Jean 1:1",
			"Apocalypse 1:1",
			"Apoc 1:1",
			"Apc 1:1",
			"Apo 1:1",
			"Rev 1:1",
			"Ap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (fra)", () => {
		assert.equal(p.parse("La Prière de Manassé 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Prière de Manassé 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Pr. Manassé 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Pr Manassé 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Pr. Man 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Pr Man 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (fra)", () => {
		const samples = [
			"La Prière de Manassé 1:1",
			"Prière de Manassé 1:1",
			"Pr. Manassé 1:1",
			"Pr Manassé 1:1",
			"Pr. Man 1:1",
			"Pr Man 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (fra)", () => {
		assert.equal(p.parse("Deutéronome 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deu 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dt 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (fra)", () => {
		const samples = [
			"Deutéronome 1:1",
			"Deut 1:1",
			"Deu 1:1",
			"Dt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (fra)", () => {
		assert.equal(p.parse("Josué 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (fra)", () => {
		const samples = [
			"Josué 1:1",
			"Josh 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (fra)", () => {
		assert.equal(p.parse("Juges 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jug 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jg 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (fra)", () => {
		const samples = [
			"Juges 1:1",
			"Judg 1:1",
			"Jug 1:1",
			"Jg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (fra)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rt 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (fra)", () => {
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
describe("Localized book 1Esd (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (fra)", () => {
		assert.equal(p.parse("1 Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esdr 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Es 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Première Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Première. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Premières Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Premières. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Premier Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Premier. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Premiers Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Premiers. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1re Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1re. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1ère Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1ère. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1er Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1er. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Esdras 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (fra)", () => {
		const samples = [
			"1 Esdras 1:1",
			"1 Esdr 1:1",
			"1 Esd 1:1",
			"1 Es 1:1",
			"1Esd 1:1",
			"Première Esdras 1:1",
			"Première. Esdras 1:1",
			"Premières Esdras 1:1",
			"Premières. Esdras 1:1",
			"Premier Esdras 1:1",
			"Premier. Esdras 1:1",
			"Premiers Esdras 1:1",
			"Premiers. Esdras 1:1",
			"1re Esdras 1:1",
			"1re. Esdras 1:1",
			"1ère Esdras 1:1",
			"1ère. Esdras 1:1",
			"1er Esdras 1:1",
			"1er. Esdras 1:1",
			"1. Esdras 1:1",
			"I Esdras 1:1",
			"I. Esdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (fra)", () => {
		assert.equal(p.parse("2 Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esdr 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Es 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Deuxième Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Deuxième. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Deuxièmes Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Deuxièmes. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2ème Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2ème. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2e Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2e. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2d Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2d. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2de Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2de. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Esdras 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (fra)", () => {
		const samples = [
			"2 Esdras 1:1",
			"2 Esdr 1:1",
			"2 Esd 1:1",
			"2 Es 1:1",
			"2Esd 1:1",
			"Deuxième Esdras 1:1",
			"Deuxième. Esdras 1:1",
			"Deuxièmes Esdras 1:1",
			"Deuxièmes. Esdras 1:1",
			"2ème Esdras 1:1",
			"2ème. Esdras 1:1",
			"2. Esdras 1:1",
			"2e Esdras 1:1",
			"2e. Esdras 1:1",
			"2d Esdras 1:1",
			"2d. Esdras 1:1",
			"2de Esdras 1:1",
			"2de. Esdras 1:1",
			"II Esdras 1:1",
			"II. Esdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (fra)", () => {
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esdr 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (fra)", () => {
		const samples = [
			"Esdras 1:1",
			"Esdr 1:1",
			"Ezra 1:1",
			"Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (fra)", () => {
		assert.equal(p.parse("Isaïe 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ésaïe 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ésa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("És 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (fra)", () => {
		const samples = [
			"Isaïe 1:1",
			"Ésaïe 1:1",
			"Isa 1:1",
			"Ésa 1:1",
			"Is 1:1",
			"És 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (fra)", () => {
		assert.equal(p.parse("Première Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Première. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Premières Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Premières. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Premier Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Premier. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Premiers Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Premiers. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1re Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1re. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ère Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ère. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1er Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1er. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 S 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (fra)", () => {
		const samples = [
			"Première Samuel 1:1",
			"Première. Samuel 1:1",
			"Premières Samuel 1:1",
			"Premières. Samuel 1:1",
			"Premier Samuel 1:1",
			"Premier. Samuel 1:1",
			"Premiers Samuel 1:1",
			"Premiers. Samuel 1:1",
			"1re Samuel 1:1",
			"1re. Samuel 1:1",
			"1ère Samuel 1:1",
			"1ère. Samuel 1:1",
			"1er Samuel 1:1",
			"1er. Samuel 1:1",
			"1 Samuel 1:1",
			"1. Samuel 1:1",
			"I Samuel 1:1",
			"I. Samuel 1:1",
			"1 Sam 1:1",
			"1 Sa 1:1",
			"1Sam 1:1",
			"1 S 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (fra)", () => {
		assert.equal(p.parse("Deuxième Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Deuxième. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Deuxièmes Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Deuxièmes. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ème Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ème. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2e Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2e. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2d Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2d. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2de Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2de. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 S 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (fra)", () => {
		const samples = [
			"Deuxième Samuel 1:1",
			"Deuxième. Samuel 1:1",
			"Deuxièmes Samuel 1:1",
			"Deuxièmes. Samuel 1:1",
			"2ème Samuel 1:1",
			"2ème. Samuel 1:1",
			"2 Samuel 1:1",
			"2. Samuel 1:1",
			"2e Samuel 1:1",
			"2e. Samuel 1:1",
			"2d Samuel 1:1",
			"2d. Samuel 1:1",
			"2de Samuel 1:1",
			"2de. Samuel 1:1",
			"II Samuel 1:1",
			"II. Samuel 1:1",
			"2 Sam 1:1",
			"2 Sa 1:1",
			"2Sam 1:1",
			"2 S 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (fra)", () => {
		assert.equal(p.parse("Première Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Première. Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Premières Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Premières. Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Premier Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Premier. Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Premiers Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Premiers. Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1re Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1re. Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ère Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ère. Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1er Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1er. Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 R 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (fra)", () => {
		const samples = [
			"Première Rois 1:1",
			"Première. Rois 1:1",
			"Premières Rois 1:1",
			"Premières. Rois 1:1",
			"Premier Rois 1:1",
			"Premier. Rois 1:1",
			"Premiers Rois 1:1",
			"Premiers. Rois 1:1",
			"1re Rois 1:1",
			"1re. Rois 1:1",
			"1ère Rois 1:1",
			"1ère. Rois 1:1",
			"1er Rois 1:1",
			"1er. Rois 1:1",
			"1 Rois 1:1",
			"1. Rois 1:1",
			"I Rois 1:1",
			"I. Rois 1:1",
			"1Kgs 1:1",
			"1 R 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (fra)", () => {
		assert.equal(p.parse("Deuxième Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Deuxième. Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Deuxièmes Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Deuxièmes. Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ème Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ème. Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2e Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2e. Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2d Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2d. Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2de Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2de. Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 R 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (fra)", () => {
		const samples = [
			"Deuxième Rois 1:1",
			"Deuxième. Rois 1:1",
			"Deuxièmes Rois 1:1",
			"Deuxièmes. Rois 1:1",
			"2ème Rois 1:1",
			"2ème. Rois 1:1",
			"2 Rois 1:1",
			"2. Rois 1:1",
			"2e Rois 1:1",
			"2e. Rois 1:1",
			"2d Rois 1:1",
			"2d. Rois 1:1",
			"2de Rois 1:1",
			"2de. Rois 1:1",
			"II Rois 1:1",
			"II. Rois 1:1",
			"2Kgs 1:1",
			"2 R 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (fra)", () => {
		assert.equal(p.parse("Première Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Première. Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Premières Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Premières. Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Premier Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Premier. Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Premiers Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Premiers. Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1re Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1re. Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ère Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ère. Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1er Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1er. Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Chron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Chro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ch 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (fra)", () => {
		const samples = [
			"Première Chroniques 1:1",
			"Première. Chroniques 1:1",
			"Premières Chroniques 1:1",
			"Premières. Chroniques 1:1",
			"Premier Chroniques 1:1",
			"Premier. Chroniques 1:1",
			"Premiers Chroniques 1:1",
			"Premiers. Chroniques 1:1",
			"1re Chroniques 1:1",
			"1re. Chroniques 1:1",
			"1ère Chroniques 1:1",
			"1ère. Chroniques 1:1",
			"1er Chroniques 1:1",
			"1er. Chroniques 1:1",
			"1 Chroniques 1:1",
			"1. Chroniques 1:1",
			"I Chroniques 1:1",
			"I. Chroniques 1:1",
			"1 Chron 1:1",
			"1 Chro 1:1",
			"1 Chr 1:1",
			"1 Ch 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (fra)", () => {
		assert.equal(p.parse("Deuxième Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Deuxième. Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Deuxièmes Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Deuxièmes. Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ème Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ème. Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2e Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2e. Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2d Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2d. Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2de Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2de. Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Chron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Chro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ch 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (fra)", () => {
		const samples = [
			"Deuxième Chroniques 1:1",
			"Deuxième. Chroniques 1:1",
			"Deuxièmes Chroniques 1:1",
			"Deuxièmes. Chroniques 1:1",
			"2ème Chroniques 1:1",
			"2ème. Chroniques 1:1",
			"2 Chroniques 1:1",
			"2. Chroniques 1:1",
			"2e Chroniques 1:1",
			"2e. Chroniques 1:1",
			"2d Chroniques 1:1",
			"2d. Chroniques 1:1",
			"2de Chroniques 1:1",
			"2de. Chroniques 1:1",
			"II Chroniques 1:1",
			"II. Chroniques 1:1",
			"2 Chron 1:1",
			"2 Chro 1:1",
			"2 Chr 1:1",
			"2 Ch 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (fra)", () => {
		assert.equal(p.parse("Néhémie 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Néh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Né 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Ne 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (fra)", () => {
		const samples = [
			"Néhémie 1:1",
			"Neh 1:1",
			"Néh 1:1",
			"Né 1:1",
			"Ne 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (fra)", () => {
		assert.equal(p.parse("Esther (Grec) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esther (grec) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esther Grec 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esther grec 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esther Gr 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esther gr 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esth Gr 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esth gr 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (fra)", () => {
		const samples = [
			"Esther (Grec) 1:1",
			"Esther (grec) 1:1",
			"Esther Grec 1:1",
			"Esther grec 1:1",
			"Esther Gr 1:1",
			"Esther gr 1:1",
			"Esth Gr 1:1",
			"Esth gr 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (fra)", () => {
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (fra)", () => {
		const samples = [
			"Esther 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (fra)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jb 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (fra)", () => {
		const samples = [
			"Job 1:1",
			"Jb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (fra)", () => {
		assert.equal(p.parse("Psaumes 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psaume 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psau 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psa 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (fra)", () => {
		const samples = [
			"Psaumes 1:1",
			"Psaume 1:1",
			"Psau 1:1",
			"Psa 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (fra)", () => {
		assert.equal(p.parse("La Prière d'Azariah 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("La Prière d'Azarias 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Prière d'Azariah 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Prière d'Azarias 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Prière d’Azarias 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Pr. Azar 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Pr Azar 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (fra)", () => {
		const samples = [
			"La Prière d'Azariah 1:1",
			"La Prière d'Azarias 1:1",
			"Prière d'Azariah 1:1",
			"Prière d'Azarias 1:1",
			"Prière d’Azarias 1:1",
			"Pr. Azar 1:1",
			"Pr Azar 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (fra)", () => {
		assert.equal(p.parse("Proverbes 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pro 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prv 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pr 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (fra)", () => {
		const samples = [
			"Proverbes 1:1",
			"Prov 1:1",
			"Pro 1:1",
			"Prv 1:1",
			"Pr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (fra)", () => {
		assert.equal(p.parse("Ecclésiaste 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Qoheleth 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Qohelet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ec 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Écclésiaste 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (fra)", () => {
		const samples = [
			"Ecclésiaste 1:1",
			"Qoheleth 1:1",
			"Qohelet 1:1",
			"Ecclés 1:1",
			"Eccl 1:1",
			"Ec 1:1",
			"Écclésiaste 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (fra)", () => {
		assert.equal(p.parse("Cantique des Trois Enfants 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Cantique des 3 Enfants 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Ct 3 E 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (fra)", () => {
		const samples = [
			"Cantique des Trois Enfants 1:1",
			"Cantique des 3 Enfants 1:1",
			"SgThree 1:1",
			"Ct 3 E 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (fra)", () => {
		assert.equal(p.parse("Cantique des Cantiques 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantique des cantiques 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantiques 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantique 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cnt 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ca 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ct 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (fra)", () => {
		const samples = [
			"Cantique des Cantiques 1:1",
			"Cantique des cantiques 1:1",
			"Cantiques 1:1",
			"Cantique 1:1",
			"Song 1:1",
			"Cnt 1:1",
			"Ca 1:1",
			"Ct 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (fra)", () => {
		assert.equal(p.parse("Jérémie 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jérém 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jér 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jr 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jé 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (fra)", () => {
		const samples = [
			"Jérémie 1:1",
			"Jérém 1:1",
			"Jer 1:1",
			"Jér 1:1",
			"Jr 1:1",
			"Jé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (fra)", () => {
		assert.equal(p.parse("Ézéchiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ézéch 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezé 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ézékiel 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (fra)", () => {
		const samples = [
			"Ézéchiel 1:1",
			"Ézéch 1:1",
			"Ezek 1:1",
			"Ezé 1:1",
			"Ez 1:1",
			"Ézékiel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (fra)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Da 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dn 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (fra)", () => {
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
describe("Localized book Hos (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (fra)", () => {
		assert.equal(p.parse("Osée 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Os 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (fra)", () => {
		const samples = [
			"Osée 1:1",
			"Hos 1:1",
			"Os 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (fra)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joël 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joë 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (fra)", () => {
		const samples = [
			"Joel 1:1",
			"Joël 1:1",
			"Joë 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (fra)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (fra)", () => {
		const samples = [
			"Amos 1:1",
			"Amo 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (fra)", () => {
		assert.equal(p.parse("Abdias 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ab 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (fra)", () => {
		const samples = [
			"Abdias 1:1",
			"Obad 1:1",
			"Abd 1:1",
			"Ab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (fra)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (fra)", () => {
		const samples = [
			"Jonah 1:1",
			"Jonas 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (fra)", () => {
		assert.equal(p.parse("Michée 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mich 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (fra)", () => {
		const samples = [
			"Michée 1:1",
			"Mich 1:1",
			"Mic 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (fra)", () => {
		assert.equal(p.parse("Nahoum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Na 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (fra)", () => {
		const samples = [
			"Nahoum 1:1",
			"Nahum 1:1",
			"Nah 1:1",
			"Na 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (fra)", () => {
		assert.equal(p.parse("Habacuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habaquq 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habac 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habak 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ha 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (fra)", () => {
		const samples = [
			"Habacuc 1:1",
			"Habakuk 1:1",
			"Habaquq 1:1",
			"Habac 1:1",
			"Habak 1:1",
			"Hab 1:1",
			"Ha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (fra)", () => {
		assert.equal(p.parse("Sophonie 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Soph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("So 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (fra)", () => {
		const samples = [
			"Sophonie 1:1",
			"Soph 1:1",
			"Zeph 1:1",
			"So 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (fra)", () => {
		assert.equal(p.parse("Aggée 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Agg 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Agée 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (fra)", () => {
		const samples = [
			"Aggée 1:1",
			"Agg 1:1",
			"Hag 1:1",
			"Ag 1:1",
			"Agée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (fra)", () => {
		assert.equal(p.parse("Zaccharie 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zacharie 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zacch 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zach 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zacc 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zah 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zac 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Za 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zc 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakarie 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (fra)", () => {
		const samples = [
			"Zaccharie 1:1",
			"Zacharie 1:1",
			"Zacch 1:1",
			"Zach 1:1",
			"Zacc 1:1",
			"Zech 1:1",
			"Zah 1:1",
			"Zac 1:1",
			"Za 1:1",
			"Zc 1:1",
			"Zakarie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (fra)", () => {
		assert.equal(p.parse("Malachie 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malach 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malch 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malac 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malc 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Ml 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (fra)", () => {
		const samples = [
			"Malachie 1:1",
			"Malach 1:1",
			"Malch 1:1",
			"Malac 1:1",
			"Malc 1:1",
			"Mal 1:1",
			"Ml 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (fra)", () => {
		assert.equal(p.parse("Saint Matthieu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Saint Maitthieu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matthieu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matth 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (fra)", () => {
		const samples = [
			"Saint Matthieu 1:1",
			"Saint Maitthieu 1:1",
			"Matthieu 1:1",
			"Matth 1:1",
			"Matt 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (fra)", () => {
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (fra)", () => {
		const samples = [
			"Marc 1:1",
			"Mark 1:1",
			"Mar 1:1",
			"Mc 1:1",
			"Mr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (fra)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (fra)", () => {
		const samples = [
			"Luke 1:1",
			"Luc 1:1",
			"Lc 1:1",
			"Lu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (fra)", () => {
		assert.equal(p.parse("1 Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Première Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Première. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Premières Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Premières. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Premier Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Premier. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Premiers Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Premiers. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1re Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1re. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ère Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ère. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1er Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1er. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jean 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (fra)", () => {
		const samples = [
			"1 Jean 1:1",
			"1John 1:1",
			"1 Jn 1:1",
			"Première Jean 1:1",
			"Première. Jean 1:1",
			"Premières Jean 1:1",
			"Premières. Jean 1:1",
			"Premier Jean 1:1",
			"Premier. Jean 1:1",
			"Premiers Jean 1:1",
			"Premiers. Jean 1:1",
			"1re Jean 1:1",
			"1re. Jean 1:1",
			"1ère Jean 1:1",
			"1ère. Jean 1:1",
			"1er Jean 1:1",
			"1er. Jean 1:1",
			"1. Jean 1:1",
			"I Jean 1:1",
			"I. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (fra)", () => {
		assert.equal(p.parse("2 Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Deuxième Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Deuxième. Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Deuxièmes Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Deuxièmes. Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ème Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ème. Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2e Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2e. Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2d Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2d. Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2de Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2de. Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jean 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (fra)", () => {
		const samples = [
			"2 Jean 1:1",
			"2John 1:1",
			"2 Jn 1:1",
			"Deuxième Jean 1:1",
			"Deuxième. Jean 1:1",
			"Deuxièmes Jean 1:1",
			"Deuxièmes. Jean 1:1",
			"2ème Jean 1:1",
			"2ème. Jean 1:1",
			"2. Jean 1:1",
			"2e Jean 1:1",
			"2e. Jean 1:1",
			"2d Jean 1:1",
			"2d. Jean 1:1",
			"2de Jean 1:1",
			"2de. Jean 1:1",
			"II Jean 1:1",
			"II. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (fra)", () => {
		assert.equal(p.parse("3 Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Troisième Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Troisième. Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Troisièmes Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Troisièmes. Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ème Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ème. Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3e Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3e. Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Jean 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (fra)", () => {
		const samples = [
			"3 Jean 1:1",
			"3John 1:1",
			"3 Jn 1:1",
			"Troisième Jean 1:1",
			"Troisième. Jean 1:1",
			"Troisièmes Jean 1:1",
			"Troisièmes. Jean 1:1",
			"3ème Jean 1:1",
			"3ème. Jean 1:1",
			"3. Jean 1:1",
			"3e Jean 1:1",
			"3e. Jean 1:1",
			"III Jean 1:1",
			"III. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (fra)", () => {
		assert.equal(p.parse("Jean 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (fra)", () => {
		const samples = [
			"Jean 1:1",
			"John 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (fra)", () => {
		assert.equal(p.parse("Actes des Apôtres 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Actes 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Act 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ac 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (fra)", () => {
		const samples = [
			"Actes des Apôtres 1:1",
			"Actes 1:1",
			"Acts 1:1",
			"Act 1:1",
			"Ac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (fra)", () => {
		assert.equal(p.parse("Romains 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (fra)", () => {
		const samples = [
			"Romains 1:1",
			"Rom 1:1",
			"Rm 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (fra)", () => {
		assert.equal(p.parse("Première Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Première. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Premières Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Premières. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Premier Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Premier. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Premiers Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Premiers. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1re Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1re. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ère Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ère. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1er Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1er. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (fra)", () => {
		const samples = [
			"Première Corinthiens 1:1",
			"Première. Corinthiens 1:1",
			"Premières Corinthiens 1:1",
			"Premières. Corinthiens 1:1",
			"Premier Corinthiens 1:1",
			"Premier. Corinthiens 1:1",
			"Premiers Corinthiens 1:1",
			"Premiers. Corinthiens 1:1",
			"1re Corinthiens 1:1",
			"1re. Corinthiens 1:1",
			"1ère Corinthiens 1:1",
			"1ère. Corinthiens 1:1",
			"1er Corinthiens 1:1",
			"1er. Corinthiens 1:1",
			"1 Corinthiens 1:1",
			"1. Corinthiens 1:1",
			"I Corinthiens 1:1",
			"I. Corinthiens 1:1",
			"1 Cor 1:1",
			"1 Co 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (fra)", () => {
		assert.equal(p.parse("Deuxième Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Deuxième. Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Deuxièmes Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Deuxièmes. Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ème Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ème. Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e. Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2d Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2d. Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2de Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2de. Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (fra)", () => {
		const samples = [
			"Deuxième Corinthiens 1:1",
			"Deuxième. Corinthiens 1:1",
			"Deuxièmes Corinthiens 1:1",
			"Deuxièmes. Corinthiens 1:1",
			"2ème Corinthiens 1:1",
			"2ème. Corinthiens 1:1",
			"2 Corinthiens 1:1",
			"2. Corinthiens 1:1",
			"2e Corinthiens 1:1",
			"2e. Corinthiens 1:1",
			"2d Corinthiens 1:1",
			"2d. Corinthiens 1:1",
			"2de Corinthiens 1:1",
			"2de. Corinthiens 1:1",
			"II Corinthiens 1:1",
			"II. Corinthiens 1:1",
			"2 Cor 1:1",
			"2 Co 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (fra)", () => {
		assert.equal(p.parse("Galates 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (fra)", () => {
		const samples = [
			"Galates 1:1",
			"Gal 1:1",
			"Ga 1:1",
			"Gl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (fra)", () => {
		assert.equal(p.parse("Éphésiens 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Éphés 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Éphé 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Éph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ép 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (fra)", () => {
		const samples = [
			"Éphésiens 1:1",
			"Éphés 1:1",
			"Éphé 1:1",
			"Eph 1:1",
			"Éph 1:1",
			"Ép 1:1",
			"Ep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (fra)", () => {
		assert.equal(p.parse("Philippiens 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (fra)", () => {
		const samples = [
			"Philippiens 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (fra)", () => {
		assert.equal(p.parse("Colossiens 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (fra)", () => {
		const samples = [
			"Colossiens 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (fra)", () => {
		assert.equal(p.parse("Première Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Première Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Première. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Première. Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premières Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premières Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premières. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premières. Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premier Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premier Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premier. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premier. Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premiers Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premiers Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premiers. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premiers. Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1re Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1re Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1re. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1re. Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ère Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ère Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ère. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ère. Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1er Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1er Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1er. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1er. Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thesaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Th 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (fra)", () => {
		const samples = [
			"Première Thessaloniciens 1:1",
			"Première Thesaloniciens 1:1",
			"Première. Thessaloniciens 1:1",
			"Première. Thesaloniciens 1:1",
			"Premières Thessaloniciens 1:1",
			"Premières Thesaloniciens 1:1",
			"Premières. Thessaloniciens 1:1",
			"Premières. Thesaloniciens 1:1",
			"Premier Thessaloniciens 1:1",
			"Premier Thesaloniciens 1:1",
			"Premier. Thessaloniciens 1:1",
			"Premier. Thesaloniciens 1:1",
			"Premiers Thessaloniciens 1:1",
			"Premiers Thesaloniciens 1:1",
			"Premiers. Thessaloniciens 1:1",
			"Premiers. Thesaloniciens 1:1",
			"1re Thessaloniciens 1:1",
			"1re Thesaloniciens 1:1",
			"1re. Thessaloniciens 1:1",
			"1re. Thesaloniciens 1:1",
			"1ère Thessaloniciens 1:1",
			"1ère Thesaloniciens 1:1",
			"1ère. Thessaloniciens 1:1",
			"1ère. Thesaloniciens 1:1",
			"1er Thessaloniciens 1:1",
			"1er Thesaloniciens 1:1",
			"1er. Thessaloniciens 1:1",
			"1er. Thesaloniciens 1:1",
			"1 Thessaloniciens 1:1",
			"1 Thesaloniciens 1:1",
			"1. Thessaloniciens 1:1",
			"1. Thesaloniciens 1:1",
			"I Thessaloniciens 1:1",
			"I Thesaloniciens 1:1",
			"I. Thessaloniciens 1:1",
			"I. Thesaloniciens 1:1",
			"1 Thess 1:1",
			"1 Thes 1:1",
			"1Thess 1:1",
			"1 Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (fra)", () => {
		assert.equal(p.parse("Deuxième Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Deuxième Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Deuxième. Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Deuxième. Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Deuxièmes Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Deuxièmes Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Deuxièmes. Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Deuxièmes. Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ème Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ème Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ème. Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ème. Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e. Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e. Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2d Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2d Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2d. Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2d. Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2de Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2de Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2de. Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2de. Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thesaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Th 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (fra)", () => {
		const samples = [
			"Deuxième Thessaloniciens 1:1",
			"Deuxième Thesaloniciens 1:1",
			"Deuxième. Thessaloniciens 1:1",
			"Deuxième. Thesaloniciens 1:1",
			"Deuxièmes Thessaloniciens 1:1",
			"Deuxièmes Thesaloniciens 1:1",
			"Deuxièmes. Thessaloniciens 1:1",
			"Deuxièmes. Thesaloniciens 1:1",
			"2ème Thessaloniciens 1:1",
			"2ème Thesaloniciens 1:1",
			"2ème. Thessaloniciens 1:1",
			"2ème. Thesaloniciens 1:1",
			"2 Thessaloniciens 1:1",
			"2 Thesaloniciens 1:1",
			"2. Thessaloniciens 1:1",
			"2. Thesaloniciens 1:1",
			"2e Thessaloniciens 1:1",
			"2e Thesaloniciens 1:1",
			"2e. Thessaloniciens 1:1",
			"2e. Thesaloniciens 1:1",
			"2d Thessaloniciens 1:1",
			"2d Thesaloniciens 1:1",
			"2d. Thessaloniciens 1:1",
			"2d. Thesaloniciens 1:1",
			"2de Thessaloniciens 1:1",
			"2de Thesaloniciens 1:1",
			"2de. Thessaloniciens 1:1",
			"2de. Thesaloniciens 1:1",
			"II Thessaloniciens 1:1",
			"II Thesaloniciens 1:1",
			"II. Thessaloniciens 1:1",
			"II. Thesaloniciens 1:1",
			"2 Thess 1:1",
			"2 Thes 1:1",
			"2Thess 1:1",
			"2 Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (fra)", () => {
		assert.equal(p.parse("Première Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Première. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Premières Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Premières. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Premier Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Premier. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Premiers Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Premiers. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1re Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1re. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ère Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ère. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1er Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1er. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (fra)", () => {
		const samples = [
			"Première Timothée 1:1",
			"Première. Timothée 1:1",
			"Premières Timothée 1:1",
			"Premières. Timothée 1:1",
			"Premier Timothée 1:1",
			"Premier. Timothée 1:1",
			"Premiers Timothée 1:1",
			"Premiers. Timothée 1:1",
			"1re Timothée 1:1",
			"1re. Timothée 1:1",
			"1ère Timothée 1:1",
			"1ère. Timothée 1:1",
			"1er Timothée 1:1",
			"1er. Timothée 1:1",
			"1 Timothée 1:1",
			"1. Timothée 1:1",
			"I Timothée 1:1",
			"I. Timothée 1:1",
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
describe("Localized book 2Tim (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (fra)", () => {
		assert.equal(p.parse("Deuxième Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Deuxième. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Deuxièmes Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Deuxièmes. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ème Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ème. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2e Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2e. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2d Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2d. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2de Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2de. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (fra)", () => {
		const samples = [
			"Deuxième Timothée 1:1",
			"Deuxième. Timothée 1:1",
			"Deuxièmes Timothée 1:1",
			"Deuxièmes. Timothée 1:1",
			"2ème Timothée 1:1",
			"2ème. Timothée 1:1",
			"2 Timothée 1:1",
			"2. Timothée 1:1",
			"2e Timothée 1:1",
			"2e. Timothée 1:1",
			"2d Timothée 1:1",
			"2d. Timothée 1:1",
			"2de Timothée 1:1",
			"2de. Timothée 1:1",
			"II Timothée 1:1",
			"II. Timothée 1:1",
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
describe("Localized book Titus (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (fra)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tt 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (fra)", () => {
		const samples = [
			"Titus 1:1",
			"Tite 1:1",
			"Tit 1:1",
			"Tt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (fra)", () => {
		assert.equal(p.parse("Philémon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (fra)", () => {
		const samples = [
			"Philémon 1:1",
			"Phlm 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (fra)", () => {
		assert.equal(p.parse("Hébreux 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hébr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Héb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hé 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (fra)", () => {
		const samples = [
			"Hébreux 1:1",
			"Hébr 1:1",
			"Heb 1:1",
			"Héb 1:1",
			"Hé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (fra)", () => {
		assert.equal(p.parse("Jacques 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jaques 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jacq 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jac 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ja 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jc 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (fra)", () => {
		const samples = [
			"Jacques 1:1",
			"Jaques 1:1",
			"Jacq 1:1",
			"Jac 1:1",
			"Jas 1:1",
			"Ja 1:1",
			"Jc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (fra)", () => {
		assert.equal(p.parse("Première Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Première. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Premières Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Premières. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Premier Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Premier. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Premiers Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Premiers. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1re Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1re. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ère Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ère. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1er Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1er. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 P 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (fra)", () => {
		const samples = [
			"Première Pierre 1:1",
			"Première. Pierre 1:1",
			"Premières Pierre 1:1",
			"Premières. Pierre 1:1",
			"Premier Pierre 1:1",
			"Premier. Pierre 1:1",
			"Premiers Pierre 1:1",
			"Premiers. Pierre 1:1",
			"1re Pierre 1:1",
			"1re. Pierre 1:1",
			"1ère Pierre 1:1",
			"1ère. Pierre 1:1",
			"1er Pierre 1:1",
			"1er. Pierre 1:1",
			"1 Pierre 1:1",
			"1. Pierre 1:1",
			"I Pierre 1:1",
			"I. Pierre 1:1",
			"1 Pi 1:1",
			"1Pet 1:1",
			"1 P 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (fra)", () => {
		assert.equal(p.parse("Deuxième Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Deuxième. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Deuxièmes Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Deuxièmes. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ème Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ème. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2e Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2e. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2d Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2d. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2de Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2de. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 P 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (fra)", () => {
		const samples = [
			"Deuxième Pierre 1:1",
			"Deuxième. Pierre 1:1",
			"Deuxièmes Pierre 1:1",
			"Deuxièmes. Pierre 1:1",
			"2ème Pierre 1:1",
			"2ème. Pierre 1:1",
			"2 Pierre 1:1",
			"2. Pierre 1:1",
			"2e Pierre 1:1",
			"2e. Pierre 1:1",
			"2d Pierre 1:1",
			"2d. Pierre 1:1",
			"2de Pierre 1:1",
			"2de. Pierre 1:1",
			"II Pierre 1:1",
			"II. Pierre 1:1",
			"2 Pi 1:1",
			"2Pet 1:1",
			"2 P 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (fra)", () => {
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (fra)", () => {
		const samples = [
			"Jude 1:1",
			"Jud 1:1",
			"Jd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (fra)", () => {
		assert.equal(p.parse("Tobie 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tb 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (fra)", () => {
		const samples = [
			"Tobie 1:1",
			"Tob 1:1",
			"Tb 1:1",
			"Tobit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (fra)", () => {
		assert.equal(p.parse("Judith 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (fra)", () => {
		const samples = [
			"Judith 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (fra)", () => {
		assert.equal(p.parse("Baruch 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Ba 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruc 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (fra)", () => {
		const samples = [
			"Baruch 1:1",
			"Bar 1:1",
			"Ba 1:1",
			"Baruc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (fra)", () => {
		assert.equal(p.parse("Susanne et les deux vieillards 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Suzanne et les deux vieillards 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susanne et les vieillards 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Suzanne et les vieillards 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susanne au bain 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Suzanne au bain 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susanne 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Suzanne 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Suz 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (fra)", () => {
		const samples = [
			"Susanne et les deux vieillards 1:1",
			"Suzanne et les deux vieillards 1:1",
			"Susanne et les vieillards 1:1",
			"Suzanne et les vieillards 1:1",
			"Susanne au bain 1:1",
			"Suzanne au bain 1:1",
			"Susanne 1:1",
			"Suzanne 1:1",
			"Sus 1:1",
			"Suz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (fra)", () => {
		assert.equal(p.parse("Première Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Première. Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Premières Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Premières. Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Premier Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Premier. Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Premiers Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Premiers. Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1re Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1re. Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1ère Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1ère. Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1er Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1er. Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 M 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Premier livre des Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Machabées 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (fra)", () => {
		const samples = [
			"Première Maccabées 1:1",
			"Première. Maccabées 1:1",
			"Premières Maccabées 1:1",
			"Premières. Maccabées 1:1",
			"Premier Maccabées 1:1",
			"Premier. Maccabées 1:1",
			"Premiers Maccabées 1:1",
			"Premiers. Maccabées 1:1",
			"1re Maccabées 1:1",
			"1re. Maccabées 1:1",
			"1ère Maccabées 1:1",
			"1ère. Maccabées 1:1",
			"1er Maccabées 1:1",
			"1er. Maccabées 1:1",
			"1 Maccabées 1:1",
			"1. Maccabées 1:1",
			"I Maccabées 1:1",
			"I. Maccabées 1:1",
			"1 Macc 1:1",
			"1Macc 1:1",
			"1 M 1:1",
			"Premier livre des Maccabées 1:1",
			"1 Machabées 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (fra)", () => {
		assert.equal(p.parse("Deuxième Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Deuxième. Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Deuxièmes Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Deuxièmes. Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2ème Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2ème. Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2e Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2e. Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2d Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2d. Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2de Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2de. Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 M 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Deuxième livre des Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Machabées 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (fra)", () => {
		const samples = [
			"Deuxième Maccabées 1:1",
			"Deuxième. Maccabées 1:1",
			"Deuxièmes Maccabées 1:1",
			"Deuxièmes. Maccabées 1:1",
			"2ème Maccabées 1:1",
			"2ème. Maccabées 1:1",
			"2 Maccabées 1:1",
			"2. Maccabées 1:1",
			"2e Maccabées 1:1",
			"2e. Maccabées 1:1",
			"2d Maccabées 1:1",
			"2d. Maccabées 1:1",
			"2de Maccabées 1:1",
			"2de. Maccabées 1:1",
			"II Maccabées 1:1",
			"II. Maccabées 1:1",
			"2 Macc 1:1",
			"2Macc 1:1",
			"2 M 1:1",
			"Deuxième livre des Maccabées 1:1",
			"2 Machabées 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (fra)", () => {
		assert.equal(p.parse("Troisième Maccabées 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Troisième. Maccabées 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Troisièmes Maccabées 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Troisièmes. Maccabées 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3ème Maccabées 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3ème. Maccabées 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Maccabées 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Maccabées 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3e Maccabées 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3e. Maccabées 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Maccabées 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Maccabées 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Macc 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 M 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (fra)", () => {
		const samples = [
			"Troisième Maccabées 1:1",
			"Troisième. Maccabées 1:1",
			"Troisièmes Maccabées 1:1",
			"Troisièmes. Maccabées 1:1",
			"3ème Maccabées 1:1",
			"3ème. Maccabées 1:1",
			"3 Maccabées 1:1",
			"3. Maccabées 1:1",
			"3e Maccabées 1:1",
			"3e. Maccabées 1:1",
			"III Maccabées 1:1",
			"III. Maccabées 1:1",
			"3 Macc 1:1",
			"3Macc 1:1",
			"3 M 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (fra)", () => {
		assert.equal(p.parse("Quatrième Maccabées 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Quatrième. Maccabées 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Quatrièmes Maccabées 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Quatrièmes. Maccabées 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4ème Maccabées 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4ème. Maccabées 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Maccabées 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Maccabées 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4e Maccabées 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4e. Maccabées 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Maccabées 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Maccabées 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Macc 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 M 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (fra)", () => {
		const samples = [
			"Quatrième Maccabées 1:1",
			"Quatrième. Maccabées 1:1",
			"Quatrièmes Maccabées 1:1",
			"Quatrièmes. Maccabées 1:1",
			"4ème Maccabées 1:1",
			"4ème. Maccabées 1:1",
			"4 Maccabées 1:1",
			"4. Maccabées 1:1",
			"4e Maccabées 1:1",
			"4e. Maccabées 1:1",
			"IV Maccabées 1:1",
			"IV. Maccabées 1:1",
			"4 Macc 1:1",
			"4Macc 1:1",
			"4 M 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah,Job,Josh,Joel (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah,Job,Josh,Joel (fra)", () => {
		assert.equal(p.parse("Jo 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah,Job,Josh,Joel (fra)", () => {
		const samples = [
			"Jo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg,Jude (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg,Jude (fra)", () => {
		assert.equal(p.parse("Ju 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg,Jude (fra)", () => {
		const samples = [
			"Ju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil,Phlm (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil,Phlm (fra)", () => {
		assert.equal(p.parse("Phl 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Ph 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil,Phlm (fra)", () => {
		const samples = [
			"Phl 1:1",
			"Ph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (fra)", () => {
		assert.equal(p.parse("Titus 1:1 á 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1á2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 á 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (fra)", () => {
		assert.equal(p.parse("Titus 1:1, chapitres 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chapitres 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, chapitre 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chapitre 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, chap. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chap. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, chap 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chap 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, chs. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chs. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, chs 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chs 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (fra)", () => {
		assert.equal(p.parse("Exod 1:1 versets 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm versets 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 verset 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verset 6").osis(), "Phlm.1.6");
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
describe("Parser helper should handle 'and' (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (fra)", () => {
		assert.equal(p.parse("Exod 1:1 et 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 et 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 comparer 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 comparer 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (fra)", () => {
		assert.equal(p.parse("Ps 3 titre, 4:2, 5:titre").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (fra)", () => {
		assert.equal(p.parse("Rev 3et suivant, 4:2et suivant").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (fra)", () => {
		assert.deepEqual(p.parse("Lev 1 (LSG)").osis_and_translations(), [["Lev.1","LSG"]]);
		assert.deepEqual(p.parse("Lev 1 (NEG1979)").osis_and_translations(), [["Lev.1","NEG1979"]]);
		assert.deepEqual(p.parse("Lev 1 (BDS)").osis_and_translations(), [["Lev.1","BDS"]]);
		assert.deepEqual(p.parse("Lev 1 (LSG21)").osis_and_translations(), [["Lev.1","LSG21"]]);
	});
});
describe("Parser helper should handle book ranges (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (fra)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean á 3 Jean").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (fra)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (fra)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
