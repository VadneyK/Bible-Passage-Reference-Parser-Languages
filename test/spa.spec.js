import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/spa.js";

describe("Localized book Gen (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (spa)", () => {
		assert.equal(p.parse("Génesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gén 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gn 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gé 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (spa)", () => {
		const samples = [
			"Génesis 1:1",
			"Gen 1:1",
			"Gén 1:1",
			"Gn 1:1",
			"Gé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (spa)", () => {
		assert.equal(p.parse("Éxodo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Éxod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Éxd 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Éxo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Éx 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (spa)", () => {
		const samples = [
			"Éxodo 1:1",
			"Exod 1:1",
			"Éxod 1:1",
			"Éxd 1:1",
			"Éxo 1:1",
			"Éx 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (spa)", () => {
		assert.equal(p.parse("Bel y el Serpiente 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel y el Dragón 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (spa)", () => {
		const samples = [
			"Bel y el Serpiente 1:1",
			"Bel y el Dragón 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (spa)", () => {
		assert.equal(p.parse("Levítico 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (spa)", () => {
		const samples = [
			"Levítico 1:1",
			"Lev 1:1",
			"Lv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (spa)", () => {
		assert.equal(p.parse("Números 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Núm 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nm 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nú 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nvmeros. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (spa)", () => {
		const samples = [
			"Números 1:1",
			"Num 1:1",
			"Núm 1:1",
			"Nm 1:1",
			"Nú 1:1",
			"Nvmeros. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (spa)", () => {
		assert.equal(p.parse("Eclesiástico 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirácides 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirácida 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ecclus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirác 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Si 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("El Ecclesiastico. 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (spa)", () => {
		const samples = [
			"Eclesiástico 1:1",
			"Sirácides 1:1",
			"Sirácida 1:1",
			"Ecclus 1:1",
			"Sirác 1:1",
			"Sir 1:1",
			"Si 1:1",
			"El Ecclesiastico. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (spa)", () => {
		assert.equal(p.parse("Sabiduría 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sab 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sb 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("La Sabidvria. de Salomon. 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (spa)", () => {
		const samples = [
			"Sabiduría 1:1",
			"Sab 1:1",
			"Wis 1:1",
			"Sb 1:1",
			"La Sabidvria. de Salomon. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (spa)", () => {
		assert.equal(p.parse("Lamentaciones 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamintaciones 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamentacione 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamintacione 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("La 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lm 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Las Endechas. de Ieremias. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (spa)", () => {
		const samples = [
			"Lamentaciones 1:1",
			"Lamintaciones 1:1",
			"Lamentacione 1:1",
			"Lamintacione 1:1",
			"Lam 1:1",
			"La 1:1",
			"Lm 1:1",
			"Las Endechas. de Ieremias. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (spa)", () => {
		assert.equal(p.parse("La Carta de Jeremías 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Carta de Jeremías 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Carta Jeremías 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Carta Jer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Carta de Jer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (spa)", () => {
		const samples = [
			"La Carta de Jeremías 1:1",
			"Carta de Jeremías 1:1",
			"Carta Jeremías 1:1",
			"Carta Jer 1:1",
			"EpJer 1:1",
			"Carta de Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (spa)", () => {
		assert.equal(p.parse("El Apocalipsis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalipsis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apoc 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("El Apocaly. de S. Ioan. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("El Apocalipsis de Juan 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (spa)", () => {
		const samples = [
			"El Apocalipsis 1:1",
			"Apocalipsis 1:1",
			"Apoc 1:1",
			"Rev 1:1",
			"Ap 1:1",
			"El Apocaly. de S. Ioan. 1:1",
			"El Apocalipsis de Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (spa)", () => {
		assert.equal(p.parse("La Oración de Manasés 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Oración de Manasés 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Or. Man 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Or Man 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (spa)", () => {
		const samples = [
			"La Oración de Manasés 1:1",
			"Oración de Manasés 1:1",
			"Or. Man 1:1",
			"Or Man 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (spa)", () => {
		assert.equal(p.parse("Deuteronomio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deutoronomio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dueteronomio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deutronomio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronmio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deutoronmio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deutronmio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deu 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dt 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Devteronomio. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (spa)", () => {
		const samples = [
			"Deuteronomio 1:1",
			"Deutoronomio 1:1",
			"Dueteronomio 1:1",
			"Deutronomio 1:1",
			"Deuteronmio 1:1",
			"Deutoronmio 1:1",
			"Deutronmio 1:1",
			"Deut 1:1",
			"Deu 1:1",
			"Dt 1:1",
			"Devteronomio. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (spa)", () => {
		assert.equal(p.parse("Josué 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iosve. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (spa)", () => {
		const samples = [
			"Josué 1:1",
			"Josh 1:1",
			"Jos 1:1",
			"Iosve. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (spa)", () => {
		assert.equal(p.parse("Jueces 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Juec 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jue 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jc 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ivezes. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (spa)", () => {
		const samples = [
			"Jueces 1:1",
			"Judg 1:1",
			"Juec 1:1",
			"Jue 1:1",
			"Jc 1:1",
			"Ivezes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (spa)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rt 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (spa)", () => {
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
describe("Localized book 1Esd (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (spa)", () => {
		assert.equal(p.parse("1 Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esdr 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1.º Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1.º. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1º Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1º. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1.o Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1.o. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1o Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1o. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Primer Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Primer. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Primero Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Primero. Esdras 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (spa)", () => {
		const samples = [
			"1 Esdras 1:1",
			"1 Esdr 1:1",
			"1 Esd 1:1",
			"1Esd 1:1",
			"1.º Esdras 1:1",
			"1.º. Esdras 1:1",
			"1º Esdras 1:1",
			"1º. Esdras 1:1",
			"1.o Esdras 1:1",
			"1.o. Esdras 1:1",
			"1o Esdras 1:1",
			"1o. Esdras 1:1",
			"1. Esdras 1:1",
			"I Esdras 1:1",
			"I. Esdras 1:1",
			"Primer Esdras 1:1",
			"Primer. Esdras 1:1",
			"Primero Esdras 1:1",
			"Primero. Esdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (spa)", () => {
		assert.equal(p.parse("2 Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esdr 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2.º Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2.º. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2º Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2º. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2.o Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2.o. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2o Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2o. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Segundo Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Segundo. Esdras 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (spa)", () => {
		const samples = [
			"2 Esdras 1:1",
			"2 Esdr 1:1",
			"2 Esd 1:1",
			"2Esd 1:1",
			"2.º Esdras 1:1",
			"2.º. Esdras 1:1",
			"2º Esdras 1:1",
			"2º. Esdras 1:1",
			"2.o Esdras 1:1",
			"2.o. Esdras 1:1",
			"2o Esdras 1:1",
			"2o. Esdras 1:1",
			"2. Esdras 1:1",
			"II Esdras 1:1",
			"II. Esdras 1:1",
			"Segundo Esdras 1:1",
			"Segundo. Esdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (spa)", () => {
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esdr 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (spa)", () => {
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
describe("Localized book Isa (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (spa)", () => {
		assert.equal(p.parse("Isaías 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isayas. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (spa)", () => {
		const samples = [
			"Isaías 1:1",
			"Isa 1:1",
			"Is 1:1",
			"Isayas. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (spa)", () => {
		assert.equal(p.parse("1.º Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1.º. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1º Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1º. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1.o Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1.o. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1o Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1o. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primer Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primer. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primero Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Primero. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sm 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 S 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. de Samvel. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (spa)", () => {
		const samples = [
			"1.º Samuel 1:1",
			"1.º. Samuel 1:1",
			"1º Samuel 1:1",
			"1º. Samuel 1:1",
			"1.o Samuel 1:1",
			"1.o. Samuel 1:1",
			"1o Samuel 1:1",
			"1o. Samuel 1:1",
			"1 Samuel 1:1",
			"1. Samuel 1:1",
			"I Samuel 1:1",
			"I. Samuel 1:1",
			"Primer Samuel 1:1",
			"Primer. Samuel 1:1",
			"Primero Samuel 1:1",
			"Primero. Samuel 1:1",
			"1 Sam 1:1",
			"1 Sa 1:1",
			"1 Sm 1:1",
			"1Sam 1:1",
			"1 S 1:1",
			"I. de Samvel. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (spa)", () => {
		assert.equal(p.parse("2.º Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2.º. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2º Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2º. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2.o Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2.o. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2o Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2o. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Segundo Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Segundo. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sm 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. de Samvel. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (spa)", () => {
		const samples = [
			"2.º Samuel 1:1",
			"2.º. Samuel 1:1",
			"2º Samuel 1:1",
			"2º. Samuel 1:1",
			"2.o Samuel 1:1",
			"2.o. Samuel 1:1",
			"2o Samuel 1:1",
			"2o. Samuel 1:1",
			"2 Samuel 1:1",
			"2. Samuel 1:1",
			"II Samuel 1:1",
			"II. Samuel 1:1",
			"Segundo Samuel 1:1",
			"Segundo. Samuel 1:1",
			"2 Sam 1:1",
			"2 Sa 1:1",
			"2 Sm 1:1",
			"2Sam 1:1",
			"2 S 1:1",
			"II. de Samvel. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (spa)", () => {
		assert.equal(p.parse("1.º Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1.º. Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1º Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1º. Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1.o Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1.o. Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1o Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1o. Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Primer Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Primer. Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Primero Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Primero. Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Ryes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Rees 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Reys 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Reye 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Res 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Rys 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Rye 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Ree 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Rey 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Rs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Re 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Ry 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 R 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. de los Reyes. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (spa)", () => {
		const samples = [
			"1.º Reyes 1:1",
			"1.º. Reyes 1:1",
			"1º Reyes 1:1",
			"1º. Reyes 1:1",
			"1.o Reyes 1:1",
			"1.o. Reyes 1:1",
			"1o Reyes 1:1",
			"1o. Reyes 1:1",
			"1 Reyes 1:1",
			"1. Reyes 1:1",
			"I Reyes 1:1",
			"I. Reyes 1:1",
			"Primer Reyes 1:1",
			"Primer. Reyes 1:1",
			"Primero Reyes 1:1",
			"Primero. Reyes 1:1",
			"1 Ryes 1:1",
			"1 Rees 1:1",
			"1 Reys 1:1",
			"1 Reye 1:1",
			"1 Res 1:1",
			"1 Rys 1:1",
			"1 Rye 1:1",
			"1 Ree 1:1",
			"1 Rey 1:1",
			"1 Rs 1:1",
			"1 Re 1:1",
			"1 Ry 1:1",
			"1Kgs 1:1",
			"1 R 1:1",
			"I. de los Reyes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (spa)", () => {
		assert.equal(p.parse("2.º Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2.º. Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2º Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2º. Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2.o Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2.o. Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2o Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2o. Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Segundo Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Segundo. Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Ryes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Rees 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Reys 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Reye 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Res 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Rys 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Rye 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Ree 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Rey 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Rs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Re 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Ry 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 R 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. de los Reyes. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (spa)", () => {
		const samples = [
			"2.º Reyes 1:1",
			"2.º. Reyes 1:1",
			"2º Reyes 1:1",
			"2º. Reyes 1:1",
			"2.o Reyes 1:1",
			"2.o. Reyes 1:1",
			"2o Reyes 1:1",
			"2o. Reyes 1:1",
			"2 Reyes 1:1",
			"2. Reyes 1:1",
			"II Reyes 1:1",
			"II. Reyes 1:1",
			"Segundo Reyes 1:1",
			"Segundo. Reyes 1:1",
			"2 Ryes 1:1",
			"2 Rees 1:1",
			"2 Reys 1:1",
			"2 Reye 1:1",
			"2 Res 1:1",
			"2 Rys 1:1",
			"2 Rye 1:1",
			"2 Ree 1:1",
			"2 Rey 1:1",
			"2 Rs 1:1",
			"2 Re 1:1",
			"2 Ry 1:1",
			"2Kgs 1:1",
			"2 R 1:1",
			"II. de los Reyes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (spa)", () => {
		assert.equal(p.parse("1.º Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1.º. Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1º Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1º. Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1.o Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1.o. Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1o Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1o. Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Primer Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Primer. Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Primero Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Primero. Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Crón 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Cró 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Cr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. de las Chronicas. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (spa)", () => {
		const samples = [
			"1.º Crónicas 1:1",
			"1.º. Crónicas 1:1",
			"1º Crónicas 1:1",
			"1º. Crónicas 1:1",
			"1.o Crónicas 1:1",
			"1.o. Crónicas 1:1",
			"1o Crónicas 1:1",
			"1o. Crónicas 1:1",
			"1 Crónicas 1:1",
			"1. Crónicas 1:1",
			"I Crónicas 1:1",
			"I. Crónicas 1:1",
			"Primer Crónicas 1:1",
			"Primer. Crónicas 1:1",
			"Primero Crónicas 1:1",
			"Primero. Crónicas 1:1",
			"1 Crón 1:1",
			"1 Cró 1:1",
			"1 Cr 1:1",
			"1Chr 1:1",
			"I. de las Chronicas. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (spa)", () => {
		assert.equal(p.parse("2.º Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2.º. Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2º Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2º. Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2.o Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2.o. Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2o Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2o. Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Segundo Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Segundo. Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Crón 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Cró 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Cr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. de las Chronicas. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (spa)", () => {
		const samples = [
			"2.º Crónicas 1:1",
			"2.º. Crónicas 1:1",
			"2º Crónicas 1:1",
			"2º. Crónicas 1:1",
			"2.o Crónicas 1:1",
			"2.o. Crónicas 1:1",
			"2o Crónicas 1:1",
			"2o. Crónicas 1:1",
			"2 Crónicas 1:1",
			"2. Crónicas 1:1",
			"II Crónicas 1:1",
			"II. Crónicas 1:1",
			"Segundo Crónicas 1:1",
			"Segundo. Crónicas 1:1",
			"2 Crón 1:1",
			"2 Cró 1:1",
			"2 Cr 1:1",
			"2Chr 1:1",
			"II. de las Chronicas. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (spa)", () => {
		assert.equal(p.parse("Nehemías 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Ne 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (spa)", () => {
		const samples = [
			"Nehemías 1:1",
			"Neh 1:1",
			"Ne 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (spa)", () => {
		assert.equal(p.parse("Ester (Griego) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester (griego) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester Griego 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester griego 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Est Gr 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester (dc) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esther. 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (spa)", () => {
		const samples = [
			"Ester (Griego) 1:1",
			"Ester (griego) 1:1",
			"Ester Griego 1:1",
			"Ester griego 1:1",
			"Est Gr 1:1",
			"GkEsth 1:1",
			"Ester (dc) 1:1",
			"Esther. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (spa)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Es 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (spa)", () => {
		const samples = [
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
			"Es 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (spa)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jb 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iob. 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (spa)", () => {
		const samples = [
			"Job 1:1",
			"Jb 1:1",
			"Iob. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (spa)", () => {
		assert.equal(p.parse("Salmos 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sal 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Slm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sl 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (spa)", () => {
		const samples = [
			"Salmos 1:1",
			"Salmo 1:1",
			"Salm 1:1",
			"Sal 1:1",
			"Slm 1:1",
			"Ps 1:1",
			"Sl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (spa)", () => {
		assert.equal(p.parse("Cántico de Azarías 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Oración de Azarías 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Azarías 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Or Azar 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Or Az 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (spa)", () => {
		const samples = [
			"Cántico de Azarías 1:1",
			"Oración de Azarías 1:1",
			"Azarías 1:1",
			"Or Azar 1:1",
			"PrAzar 1:1",
			"Or Az 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (spa)", () => {
		assert.equal(p.parse("Probverbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Porverbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Preverbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Proverbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Proberbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Poverbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prverbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Preverbio 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Proverbio 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Provebios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prverbio 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prvbos 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prvbs 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prvbo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prvb 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prv 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pro 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pr 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pv 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Proverbios. de Salomon. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (spa)", () => {
		const samples = [
			"Probverbios 1:1",
			"Porverbios 1:1",
			"Preverbios 1:1",
			"Proverbios 1:1",
			"Proberbios 1:1",
			"Poverbios 1:1",
			"Prverbios 1:1",
			"Preverbio 1:1",
			"Proverbio 1:1",
			"Provebios 1:1",
			"Prverbio 1:1",
			"Prvbos 1:1",
			"Prvbs 1:1",
			"Prvbo 1:1",
			"Prov 1:1",
			"Prvb 1:1",
			"Prv 1:1",
			"Pro 1:1",
			"Pr 1:1",
			"Pv 1:1",
			"Proverbios. de Salomon. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (spa)", () => {
		assert.equal(p.parse("Ecclesiasticés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesiasticés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesiastiés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessaastés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessaistés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessiastés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessiistés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesiastiés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessaastés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessaistés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessiastés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessiistés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesaastés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesaistés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesiastés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesiistés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessaatés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessaasté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessaités 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessaisté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessiatés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessiasté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessiités 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessiisté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesaastés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesaistés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesiastés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesiistés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessaatés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessaasté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessaités 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessaisté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessiatés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessiasté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessiités 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessiisté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesaatés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesaasté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesaités 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesaisté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesiatés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesiasté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesiités 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesiisté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessaaté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessaité 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessiaté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclessiité 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesaatés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesaasté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesaités 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesaisté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesiatés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesiasté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesiités 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesiisté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessaaté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessaité 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessiaté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclessiité 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesaaté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesaité 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesiaté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesiité 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesaaté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesaité 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesiaté 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesiité 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccles 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecles 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecc 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ec 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Qo 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesiaste. de Salomon. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (spa)", () => {
		const samples = [
			"Ecclesiasticés 1:1",
			"Eclesiasticés 1:1",
			"Ecclesiastiés 1:1",
			"Ecclessaastés 1:1",
			"Ecclessaistés 1:1",
			"Ecclessiastés 1:1",
			"Ecclessiistés 1:1",
			"Eclesiastiés 1:1",
			"Eclessaastés 1:1",
			"Eclessaistés 1:1",
			"Eclessiastés 1:1",
			"Eclessiistés 1:1",
			"Ecclesaastés 1:1",
			"Ecclesaistés 1:1",
			"Ecclesiastés 1:1",
			"Ecclesiistés 1:1",
			"Ecclessaatés 1:1",
			"Ecclessaasté 1:1",
			"Ecclessaités 1:1",
			"Ecclessaisté 1:1",
			"Ecclessiatés 1:1",
			"Ecclessiasté 1:1",
			"Ecclessiités 1:1",
			"Ecclessiisté 1:1",
			"Eclesaastés 1:1",
			"Eclesaistés 1:1",
			"Eclesiastés 1:1",
			"Eclesiistés 1:1",
			"Eclessaatés 1:1",
			"Eclessaasté 1:1",
			"Eclessaités 1:1",
			"Eclessaisté 1:1",
			"Eclessiatés 1:1",
			"Eclessiasté 1:1",
			"Eclessiités 1:1",
			"Eclessiisté 1:1",
			"Ecclesaatés 1:1",
			"Ecclesaasté 1:1",
			"Ecclesaités 1:1",
			"Ecclesaisté 1:1",
			"Ecclesiatés 1:1",
			"Ecclesiasté 1:1",
			"Ecclesiités 1:1",
			"Ecclesiisté 1:1",
			"Ecclessaaté 1:1",
			"Ecclessaité 1:1",
			"Ecclessiaté 1:1",
			"Ecclessiité 1:1",
			"Eclesaatés 1:1",
			"Eclesaasté 1:1",
			"Eclesaités 1:1",
			"Eclesaisté 1:1",
			"Eclesiatés 1:1",
			"Eclesiasté 1:1",
			"Eclesiités 1:1",
			"Eclesiisté 1:1",
			"Eclessaaté 1:1",
			"Eclessaité 1:1",
			"Eclessiaté 1:1",
			"Eclessiité 1:1",
			"Ecclesaaté 1:1",
			"Ecclesaité 1:1",
			"Ecclesiaté 1:1",
			"Ecclesiité 1:1",
			"Eclesaaté 1:1",
			"Eclesaité 1:1",
			"Eclesiaté 1:1",
			"Eclesiité 1:1",
			"Eccles 1:1",
			"Ecles 1:1",
			"Eccl 1:1",
			"Ecc 1:1",
			"Ecl 1:1",
			"Ec 1:1",
			"Qo 1:1",
			"Ecclesiaste. de Salomon. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (spa)", () => {
		assert.equal(p.parse("El Canto de los Tres Jóvenes Hebreos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("El Himno de los Tres Jóvenes Hebreos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("El Canto de los Tres Jóvenes Judíos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("El Himno de los Tres Jóvenes Judíos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Canto de los Tres Jóvenes Hebreos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("El Canto de los 3 Jóvenes Hebreos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("El Himno de los 3 Jóvenes Hebreos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Canto de los Tres Jóvenes Judíos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("El Canto de los 3 Jóvenes Judíos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("El Himno de los 3 Jóvenes Judíos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Himno de los Tres Jóvenes Judíos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Canto de los 3 Jóvenes Hebreos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Himno de los 3 Jóvenes Hebreos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Canto de los 3 Jóvenes Judíos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Himno de los 3 Jóvenes Judíos 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Canto de los Tres Jóvenes 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Himno de los Tres Jóvenes 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Canto de los 3 Jóvenes 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Himno de los 3 Jóvenes 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Tres Jóvenes 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("3 Jóvenes 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Ct 3 Jó 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (spa)", () => {
		const samples = [
			"El Canto de los Tres Jóvenes Hebreos 1:1",
			"El Himno de los Tres Jóvenes Hebreos 1:1",
			"El Canto de los Tres Jóvenes Judíos 1:1",
			"El Himno de los Tres Jóvenes Judíos 1:1",
			"Canto de los Tres Jóvenes Hebreos 1:1",
			"El Canto de los 3 Jóvenes Hebreos 1:1",
			"El Himno de los 3 Jóvenes Hebreos 1:1",
			"Canto de los Tres Jóvenes Judíos 1:1",
			"El Canto de los 3 Jóvenes Judíos 1:1",
			"El Himno de los 3 Jóvenes Judíos 1:1",
			"Himno de los Tres Jóvenes Judíos 1:1",
			"Canto de los 3 Jóvenes Hebreos 1:1",
			"Himno de los 3 Jóvenes Hebreos 1:1",
			"Canto de los 3 Jóvenes Judíos 1:1",
			"Himno de los 3 Jóvenes Judíos 1:1",
			"Canto de los Tres Jóvenes 1:1",
			"Himno de los Tres Jóvenes 1:1",
			"Canto de los 3 Jóvenes 1:1",
			"Himno de los 3 Jóvenes 1:1",
			"Tres Jóvenes 1:1",
			"3 Jóvenes 1:1",
			"Ct 3 Jó 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (spa)", () => {
		assert.equal(p.parse("El Cantar de los Cantares 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantare de los Cantares 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantar de los Cantares 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantares 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cant 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Can 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cnt 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ct 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantares de Salomón 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantares. de Salomon. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (spa)", () => {
		const samples = [
			"El Cantar de los Cantares 1:1",
			"Cantare de los Cantares 1:1",
			"Cantar de los Cantares 1:1",
			"Cantares 1:1",
			"Cant 1:1",
			"Song 1:1",
			"Can 1:1",
			"Cnt 1:1",
			"Ct 1:1",
			"Cantares de Salomón 1:1",
			"Cantares. de Salomon. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (spa)", () => {
		assert.equal(p.parse("Jeremías 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremía 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jere 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jr 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ieremias. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (spa)", () => {
		const samples = [
			"Jeremías 1:1",
			"Jeremía 1:1",
			"Jere 1:1",
			"Jer 1:1",
			"Jr 1:1",
			"Ieremias. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (spa)", () => {
		assert.equal(p.parse("Ezeequiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezeiquiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eziequiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eziiquiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezequiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezeequel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezeiquel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eziquiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eziequel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eziiquel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezequial 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezequel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eziquel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezequ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezeq 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezq 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezechiel. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (spa)", () => {
		const samples = [
			"Ezeequiel 1:1",
			"Ezeiquiel 1:1",
			"Eziequiel 1:1",
			"Eziiquiel 1:1",
			"Ezequiel 1:1",
			"Ezeequel 1:1",
			"Ezeiquel 1:1",
			"Eziquiel 1:1",
			"Eziequel 1:1",
			"Eziiquel 1:1",
			"Ezequial 1:1",
			"Ezequel 1:1",
			"Eziquel 1:1",
			"Ezequ 1:1",
			"Ezek 1:1",
			"Ezeq 1:1",
			"Eze 1:1",
			"Ezq 1:1",
			"Ez 1:1",
			"Ezechiel. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (spa)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Da 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dl 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dn 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (spa)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
			"Da 1:1",
			"Dl 1:1",
			"Dn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (spa)", () => {
		assert.equal(p.parse("Oseas 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Os 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (spa)", () => {
		const samples = [
			"Oseas 1:1",
			"Hos 1:1",
			"Os 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (spa)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joe 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ioel. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (spa)", () => {
		const samples = [
			"Joel 1:1",
			"Joe 1:1",
			"Jl 1:1",
			"Ioel. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (spa)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amós 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ams 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amó 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (spa)", () => {
		const samples = [
			"Amos 1:1",
			"Amós 1:1",
			"Ams 1:1",
			"Amó 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (spa)", () => {
		assert.equal(p.parse("Abdías 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ab 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (spa)", () => {
		const samples = [
			"Abdías 1:1",
			"Obad 1:1",
			"Abd 1:1",
			"Ab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (spa)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonás 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jns 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ionas. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (spa)", () => {
		const samples = [
			"Jonah 1:1",
			"Jonás 1:1",
			"Jns 1:1",
			"Jon 1:1",
			"Ionas. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (spa)", () => {
		assert.equal(p.parse("Miqueas 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miq 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mq 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Micheas. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (spa)", () => {
		const samples = [
			"Miqueas 1:1",
			"Mic 1:1",
			"Miq 1:1",
			"Mi 1:1",
			"Mq 1:1",
			"Micheas. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (spa)", () => {
		assert.equal(p.parse("Nahúm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahú 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Na 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nh 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahvm. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (spa)", () => {
		const samples = [
			"Nahúm 1:1",
			"Nahú 1:1",
			"Nah 1:1",
			"Na 1:1",
			"Nh 1:1",
			"Nahvm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (spa)", () => {
		assert.equal(p.parse("Habbacac 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habbacuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habacac 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habacuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habacvc. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (spa)", () => {
		const samples = [
			"Habbacac 1:1",
			"Habbacuc 1:1",
			"Habacac 1:1",
			"Habacuc 1:1",
			"Habc 1:1",
			"Hab 1:1",
			"Habacvc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (spa)", () => {
		assert.equal(p.parse("Sofonías 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("So 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sf 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sophonias. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (spa)", () => {
		const samples = [
			"Sofonías 1:1",
			"Zeph 1:1",
			"Sof 1:1",
			"So 1:1",
			"Sf 1:1",
			"Sophonias. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (spa)", () => {
		assert.equal(p.parse("Haggeo 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hageo 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ageo 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hg 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aggeo. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (spa)", () => {
		const samples = [
			"Haggeo 1:1",
			"Hageo 1:1",
			"Ageo 1:1",
			"Hag 1:1",
			"Ag 1:1",
			"Hg 1:1",
			"Aggeo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (spa)", () => {
		assert.equal(p.parse("Zacarías 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zacar 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zac 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Za 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zacharias. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (spa)", () => {
		const samples = [
			"Zacarías 1:1",
			"Zacar 1:1",
			"Zech 1:1",
			"Zac 1:1",
			"Za 1:1",
			"Zacharias. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (spa)", () => {
		assert.equal(p.parse("Malaquías 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malaqu 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Ml 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malachias. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (spa)", () => {
		const samples = [
			"Malaquías 1:1",
			"Malaqu 1:1",
			"Mala 1:1",
			"Mal 1:1",
			"Ml 1:1",
			"Malachias. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (spa)", () => {
		assert.equal(p.parse("El Evangelio de Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Evangelio de Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("San Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("S. Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("El Evangelio. segvn S. Mattheo. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (spa)", () => {
		const samples = [
			"El Evangelio de Mateo 1:1",
			"Evangelio de Mateo 1:1",
			"San Mateo 1:1",
			"Mateo 1:1",
			"Matt 1:1",
			"Mat 1:1",
			"Mt 1:1",
			"S. Mateo 1:1",
			"El Evangelio. segvn S. Mattheo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (spa)", () => {
		assert.equal(p.parse("1.º Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.º. Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1º. Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.o. Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1o. Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primer. Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Maccabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Macabbeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Maccabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Maccabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Maccabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Macabeeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Macabbeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Macabbeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Maccabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Maccabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Maccabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Macabeeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Macabbeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Maccabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Primero. Macabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mac 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 M 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Libro. de los Machab. 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (spa)", () => {
		const samples = [
			"1.º Maccabbeeos 1:1",
			"1.º Macabbeeos 1:1",
			"1.º Maccabeeos 1:1",
			"1.º Maccabbeos 1:1",
			"1.º Maccabbeeo 1:1",
			"1.º Macabeeos 1:1",
			"1.º Macabbeos 1:1",
			"1.º Macabbeeo 1:1",
			"1.º Maccabeos 1:1",
			"1.º Maccabeeo 1:1",
			"1.º Maccabbeo 1:1",
			"1.º Macabeos 1:1",
			"1.º Macabeeo 1:1",
			"1.º Macabbeo 1:1",
			"1.º Maccabeo 1:1",
			"1.º Macabeo 1:1",
			"1.º. Maccabbeeos 1:1",
			"1.º. Macabbeeos 1:1",
			"1.º. Maccabeeos 1:1",
			"1.º. Maccabbeos 1:1",
			"1.º. Maccabbeeo 1:1",
			"1.º. Macabeeos 1:1",
			"1.º. Macabbeos 1:1",
			"1.º. Macabbeeo 1:1",
			"1.º. Maccabeos 1:1",
			"1.º. Maccabeeo 1:1",
			"1.º. Maccabbeo 1:1",
			"1.º. Macabeos 1:1",
			"1.º. Macabeeo 1:1",
			"1.º. Macabbeo 1:1",
			"1.º. Maccabeo 1:1",
			"1.º. Macabeo 1:1",
			"1º Maccabbeeos 1:1",
			"1º Macabbeeos 1:1",
			"1º Maccabeeos 1:1",
			"1º Maccabbeos 1:1",
			"1º Maccabbeeo 1:1",
			"1º Macabeeos 1:1",
			"1º Macabbeos 1:1",
			"1º Macabbeeo 1:1",
			"1º Maccabeos 1:1",
			"1º Maccabeeo 1:1",
			"1º Maccabbeo 1:1",
			"1º Macabeos 1:1",
			"1º Macabeeo 1:1",
			"1º Macabbeo 1:1",
			"1º Maccabeo 1:1",
			"1º Macabeo 1:1",
			"1º. Maccabbeeos 1:1",
			"1º. Macabbeeos 1:1",
			"1º. Maccabeeos 1:1",
			"1º. Maccabbeos 1:1",
			"1º. Maccabbeeo 1:1",
			"1º. Macabeeos 1:1",
			"1º. Macabbeos 1:1",
			"1º. Macabbeeo 1:1",
			"1º. Maccabeos 1:1",
			"1º. Maccabeeo 1:1",
			"1º. Maccabbeo 1:1",
			"1º. Macabeos 1:1",
			"1º. Macabeeo 1:1",
			"1º. Macabbeo 1:1",
			"1º. Maccabeo 1:1",
			"1º. Macabeo 1:1",
			"1.o Maccabbeeos 1:1",
			"1.o Macabbeeos 1:1",
			"1.o Maccabeeos 1:1",
			"1.o Maccabbeos 1:1",
			"1.o Maccabbeeo 1:1",
			"1.o Macabeeos 1:1",
			"1.o Macabbeos 1:1",
			"1.o Macabbeeo 1:1",
			"1.o Maccabeos 1:1",
			"1.o Maccabeeo 1:1",
			"1.o Maccabbeo 1:1",
			"1.o Macabeos 1:1",
			"1.o Macabeeo 1:1",
			"1.o Macabbeo 1:1",
			"1.o Maccabeo 1:1",
			"1.o Macabeo 1:1",
			"1.o. Maccabbeeos 1:1",
			"1.o. Macabbeeos 1:1",
			"1.o. Maccabeeos 1:1",
			"1.o. Maccabbeos 1:1",
			"1.o. Maccabbeeo 1:1",
			"1.o. Macabeeos 1:1",
			"1.o. Macabbeos 1:1",
			"1.o. Macabbeeo 1:1",
			"1.o. Maccabeos 1:1",
			"1.o. Maccabeeo 1:1",
			"1.o. Maccabbeo 1:1",
			"1.o. Macabeos 1:1",
			"1.o. Macabeeo 1:1",
			"1.o. Macabbeo 1:1",
			"1.o. Maccabeo 1:1",
			"1.o. Macabeo 1:1",
			"1o Maccabbeeos 1:1",
			"1o Macabbeeos 1:1",
			"1o Maccabeeos 1:1",
			"1o Maccabbeos 1:1",
			"1o Maccabbeeo 1:1",
			"1o Macabeeos 1:1",
			"1o Macabbeos 1:1",
			"1o Macabbeeo 1:1",
			"1o Maccabeos 1:1",
			"1o Maccabeeo 1:1",
			"1o Maccabbeo 1:1",
			"1o Macabeos 1:1",
			"1o Macabeeo 1:1",
			"1o Macabbeo 1:1",
			"1o Maccabeo 1:1",
			"1o Macabeo 1:1",
			"1o. Maccabbeeos 1:1",
			"1o. Macabbeeos 1:1",
			"1o. Maccabeeos 1:1",
			"1o. Maccabbeos 1:1",
			"1o. Maccabbeeo 1:1",
			"1o. Macabeeos 1:1",
			"1o. Macabbeos 1:1",
			"1o. Macabbeeo 1:1",
			"1o. Maccabeos 1:1",
			"1o. Maccabeeo 1:1",
			"1o. Maccabbeo 1:1",
			"1o. Macabeos 1:1",
			"1o. Macabeeo 1:1",
			"1o. Macabbeo 1:1",
			"1o. Maccabeo 1:1",
			"1o. Macabeo 1:1",
			"1 Maccabbeeos 1:1",
			"1 Macabbeeos 1:1",
			"1 Maccabeeos 1:1",
			"1 Maccabbeos 1:1",
			"1 Maccabbeeo 1:1",
			"1 Macabeeos 1:1",
			"1 Macabbeos 1:1",
			"1 Macabbeeo 1:1",
			"1 Maccabeos 1:1",
			"1 Maccabeeo 1:1",
			"1 Maccabbeo 1:1",
			"1 Macabeos 1:1",
			"1 Macabeeo 1:1",
			"1 Macabbeo 1:1",
			"1 Maccabeo 1:1",
			"1 Macabeo 1:1",
			"1. Maccabbeeos 1:1",
			"1. Macabbeeos 1:1",
			"1. Maccabeeos 1:1",
			"1. Maccabbeos 1:1",
			"1. Maccabbeeo 1:1",
			"1. Macabeeos 1:1",
			"1. Macabbeos 1:1",
			"1. Macabbeeo 1:1",
			"1. Maccabeos 1:1",
			"1. Maccabeeo 1:1",
			"1. Maccabbeo 1:1",
			"1. Macabeos 1:1",
			"1. Macabeeo 1:1",
			"1. Macabbeo 1:1",
			"1. Maccabeo 1:1",
			"1. Macabeo 1:1",
			"I Maccabbeeos 1:1",
			"I Macabbeeos 1:1",
			"I Maccabeeos 1:1",
			"I Maccabbeos 1:1",
			"I Maccabbeeo 1:1",
			"I Macabeeos 1:1",
			"I Macabbeos 1:1",
			"I Macabbeeo 1:1",
			"I Maccabeos 1:1",
			"I Maccabeeo 1:1",
			"I Maccabbeo 1:1",
			"I Macabeos 1:1",
			"I Macabeeo 1:1",
			"I Macabbeo 1:1",
			"I Maccabeo 1:1",
			"I Macabeo 1:1",
			"I. Maccabbeeos 1:1",
			"I. Macabbeeos 1:1",
			"I. Maccabeeos 1:1",
			"I. Maccabbeos 1:1",
			"I. Maccabbeeo 1:1",
			"I. Macabeeos 1:1",
			"I. Macabbeos 1:1",
			"I. Macabbeeo 1:1",
			"I. Maccabeos 1:1",
			"I. Maccabeeo 1:1",
			"I. Maccabbeo 1:1",
			"I. Macabeos 1:1",
			"I. Macabeeo 1:1",
			"I. Macabbeo 1:1",
			"I. Maccabeo 1:1",
			"I. Macabeo 1:1",
			"Primer Maccabbeeos 1:1",
			"Primer Macabbeeos 1:1",
			"Primer Maccabeeos 1:1",
			"Primer Maccabbeos 1:1",
			"Primer Maccabbeeo 1:1",
			"Primer Macabeeos 1:1",
			"Primer Macabbeos 1:1",
			"Primer Macabbeeo 1:1",
			"Primer Maccabeos 1:1",
			"Primer Maccabeeo 1:1",
			"Primer Maccabbeo 1:1",
			"Primer Macabeos 1:1",
			"Primer Macabeeo 1:1",
			"Primer Macabbeo 1:1",
			"Primer Maccabeo 1:1",
			"Primer Macabeo 1:1",
			"Primer. Maccabbeeos 1:1",
			"Primer. Macabbeeos 1:1",
			"Primer. Maccabeeos 1:1",
			"Primer. Maccabbeos 1:1",
			"Primer. Maccabbeeo 1:1",
			"Primer. Macabeeos 1:1",
			"Primer. Macabbeos 1:1",
			"Primer. Macabbeeo 1:1",
			"Primer. Maccabeos 1:1",
			"Primer. Maccabeeo 1:1",
			"Primer. Maccabbeo 1:1",
			"Primer. Macabeos 1:1",
			"Primer. Macabeeo 1:1",
			"Primer. Macabbeo 1:1",
			"Primer. Maccabeo 1:1",
			"Primer. Macabeo 1:1",
			"Primero Maccabbeeos 1:1",
			"Primero Macabbeeos 1:1",
			"Primero Maccabeeos 1:1",
			"Primero Maccabbeos 1:1",
			"Primero Maccabbeeo 1:1",
			"Primero Macabeeos 1:1",
			"Primero Macabbeos 1:1",
			"Primero Macabbeeo 1:1",
			"Primero Maccabeos 1:1",
			"Primero Maccabeeo 1:1",
			"Primero Maccabbeo 1:1",
			"Primero Macabeos 1:1",
			"Primero Macabeeo 1:1",
			"Primero Macabbeo 1:1",
			"Primero Maccabeo 1:1",
			"Primero Macabeo 1:1",
			"Primero. Maccabbeeos 1:1",
			"Primero. Macabbeeos 1:1",
			"Primero. Maccabeeos 1:1",
			"Primero. Maccabbeos 1:1",
			"Primero. Maccabbeeo 1:1",
			"Primero. Macabeeos 1:1",
			"Primero. Macabbeos 1:1",
			"Primero. Macabbeeo 1:1",
			"Primero. Maccabeos 1:1",
			"Primero. Maccabeeo 1:1",
			"Primero. Maccabbeo 1:1",
			"Primero. Macabeos 1:1",
			"Primero. Macabeeo 1:1",
			"Primero. Macabbeo 1:1",
			"Primero. Maccabeo 1:1",
			"Primero. Macabeo 1:1",
			"1 Macc 1:1",
			"1 Mac 1:1",
			"1Macc 1:1",
			"1 Mc 1:1",
			"1 M 1:1",
			"I. Libro. de los Machab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (spa)", () => {
		assert.equal(p.parse("2.º Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.º. Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2º. Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.o. Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2o. Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Maccabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Macabbeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Maccabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Maccabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Maccabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Macabeeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Macabbeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Macabbeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Maccabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Maccabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Maccabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Macabeeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Macabbeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Maccabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Segundo. Macabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mac 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 M 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Libro. de los Machab. 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (spa)", () => {
		const samples = [
			"2.º Maccabbeeos 1:1",
			"2.º Macabbeeos 1:1",
			"2.º Maccabeeos 1:1",
			"2.º Maccabbeos 1:1",
			"2.º Maccabbeeo 1:1",
			"2.º Macabeeos 1:1",
			"2.º Macabbeos 1:1",
			"2.º Macabbeeo 1:1",
			"2.º Maccabeos 1:1",
			"2.º Maccabeeo 1:1",
			"2.º Maccabbeo 1:1",
			"2.º Macabeos 1:1",
			"2.º Macabeeo 1:1",
			"2.º Macabbeo 1:1",
			"2.º Maccabeo 1:1",
			"2.º Macabeo 1:1",
			"2.º. Maccabbeeos 1:1",
			"2.º. Macabbeeos 1:1",
			"2.º. Maccabeeos 1:1",
			"2.º. Maccabbeos 1:1",
			"2.º. Maccabbeeo 1:1",
			"2.º. Macabeeos 1:1",
			"2.º. Macabbeos 1:1",
			"2.º. Macabbeeo 1:1",
			"2.º. Maccabeos 1:1",
			"2.º. Maccabeeo 1:1",
			"2.º. Maccabbeo 1:1",
			"2.º. Macabeos 1:1",
			"2.º. Macabeeo 1:1",
			"2.º. Macabbeo 1:1",
			"2.º. Maccabeo 1:1",
			"2.º. Macabeo 1:1",
			"2º Maccabbeeos 1:1",
			"2º Macabbeeos 1:1",
			"2º Maccabeeos 1:1",
			"2º Maccabbeos 1:1",
			"2º Maccabbeeo 1:1",
			"2º Macabeeos 1:1",
			"2º Macabbeos 1:1",
			"2º Macabbeeo 1:1",
			"2º Maccabeos 1:1",
			"2º Maccabeeo 1:1",
			"2º Maccabbeo 1:1",
			"2º Macabeos 1:1",
			"2º Macabeeo 1:1",
			"2º Macabbeo 1:1",
			"2º Maccabeo 1:1",
			"2º Macabeo 1:1",
			"2º. Maccabbeeos 1:1",
			"2º. Macabbeeos 1:1",
			"2º. Maccabeeos 1:1",
			"2º. Maccabbeos 1:1",
			"2º. Maccabbeeo 1:1",
			"2º. Macabeeos 1:1",
			"2º. Macabbeos 1:1",
			"2º. Macabbeeo 1:1",
			"2º. Maccabeos 1:1",
			"2º. Maccabeeo 1:1",
			"2º. Maccabbeo 1:1",
			"2º. Macabeos 1:1",
			"2º. Macabeeo 1:1",
			"2º. Macabbeo 1:1",
			"2º. Maccabeo 1:1",
			"2º. Macabeo 1:1",
			"2.o Maccabbeeos 1:1",
			"2.o Macabbeeos 1:1",
			"2.o Maccabeeos 1:1",
			"2.o Maccabbeos 1:1",
			"2.o Maccabbeeo 1:1",
			"2.o Macabeeos 1:1",
			"2.o Macabbeos 1:1",
			"2.o Macabbeeo 1:1",
			"2.o Maccabeos 1:1",
			"2.o Maccabeeo 1:1",
			"2.o Maccabbeo 1:1",
			"2.o Macabeos 1:1",
			"2.o Macabeeo 1:1",
			"2.o Macabbeo 1:1",
			"2.o Maccabeo 1:1",
			"2.o Macabeo 1:1",
			"2.o. Maccabbeeos 1:1",
			"2.o. Macabbeeos 1:1",
			"2.o. Maccabeeos 1:1",
			"2.o. Maccabbeos 1:1",
			"2.o. Maccabbeeo 1:1",
			"2.o. Macabeeos 1:1",
			"2.o. Macabbeos 1:1",
			"2.o. Macabbeeo 1:1",
			"2.o. Maccabeos 1:1",
			"2.o. Maccabeeo 1:1",
			"2.o. Maccabbeo 1:1",
			"2.o. Macabeos 1:1",
			"2.o. Macabeeo 1:1",
			"2.o. Macabbeo 1:1",
			"2.o. Maccabeo 1:1",
			"2.o. Macabeo 1:1",
			"2o Maccabbeeos 1:1",
			"2o Macabbeeos 1:1",
			"2o Maccabeeos 1:1",
			"2o Maccabbeos 1:1",
			"2o Maccabbeeo 1:1",
			"2o Macabeeos 1:1",
			"2o Macabbeos 1:1",
			"2o Macabbeeo 1:1",
			"2o Maccabeos 1:1",
			"2o Maccabeeo 1:1",
			"2o Maccabbeo 1:1",
			"2o Macabeos 1:1",
			"2o Macabeeo 1:1",
			"2o Macabbeo 1:1",
			"2o Maccabeo 1:1",
			"2o Macabeo 1:1",
			"2o. Maccabbeeos 1:1",
			"2o. Macabbeeos 1:1",
			"2o. Maccabeeos 1:1",
			"2o. Maccabbeos 1:1",
			"2o. Maccabbeeo 1:1",
			"2o. Macabeeos 1:1",
			"2o. Macabbeos 1:1",
			"2o. Macabbeeo 1:1",
			"2o. Maccabeos 1:1",
			"2o. Maccabeeo 1:1",
			"2o. Maccabbeo 1:1",
			"2o. Macabeos 1:1",
			"2o. Macabeeo 1:1",
			"2o. Macabbeo 1:1",
			"2o. Maccabeo 1:1",
			"2o. Macabeo 1:1",
			"2 Maccabbeeos 1:1",
			"2 Macabbeeos 1:1",
			"2 Maccabeeos 1:1",
			"2 Maccabbeos 1:1",
			"2 Maccabbeeo 1:1",
			"2 Macabeeos 1:1",
			"2 Macabbeos 1:1",
			"2 Macabbeeo 1:1",
			"2 Maccabeos 1:1",
			"2 Maccabeeo 1:1",
			"2 Maccabbeo 1:1",
			"2 Macabeos 1:1",
			"2 Macabeeo 1:1",
			"2 Macabbeo 1:1",
			"2 Maccabeo 1:1",
			"2 Macabeo 1:1",
			"2. Maccabbeeos 1:1",
			"2. Macabbeeos 1:1",
			"2. Maccabeeos 1:1",
			"2. Maccabbeos 1:1",
			"2. Maccabbeeo 1:1",
			"2. Macabeeos 1:1",
			"2. Macabbeos 1:1",
			"2. Macabbeeo 1:1",
			"2. Maccabeos 1:1",
			"2. Maccabeeo 1:1",
			"2. Maccabbeo 1:1",
			"2. Macabeos 1:1",
			"2. Macabeeo 1:1",
			"2. Macabbeo 1:1",
			"2. Maccabeo 1:1",
			"2. Macabeo 1:1",
			"II Maccabbeeos 1:1",
			"II Macabbeeos 1:1",
			"II Maccabeeos 1:1",
			"II Maccabbeos 1:1",
			"II Maccabbeeo 1:1",
			"II Macabeeos 1:1",
			"II Macabbeos 1:1",
			"II Macabbeeo 1:1",
			"II Maccabeos 1:1",
			"II Maccabeeo 1:1",
			"II Maccabbeo 1:1",
			"II Macabeos 1:1",
			"II Macabeeo 1:1",
			"II Macabbeo 1:1",
			"II Maccabeo 1:1",
			"II Macabeo 1:1",
			"II. Maccabbeeos 1:1",
			"II. Macabbeeos 1:1",
			"II. Maccabeeos 1:1",
			"II. Maccabbeos 1:1",
			"II. Maccabbeeo 1:1",
			"II. Macabeeos 1:1",
			"II. Macabbeos 1:1",
			"II. Macabbeeo 1:1",
			"II. Maccabeos 1:1",
			"II. Maccabeeo 1:1",
			"II. Maccabbeo 1:1",
			"II. Macabeos 1:1",
			"II. Macabeeo 1:1",
			"II. Macabbeo 1:1",
			"II. Maccabeo 1:1",
			"II. Macabeo 1:1",
			"Segundo Maccabbeeos 1:1",
			"Segundo Macabbeeos 1:1",
			"Segundo Maccabeeos 1:1",
			"Segundo Maccabbeos 1:1",
			"Segundo Maccabbeeo 1:1",
			"Segundo Macabeeos 1:1",
			"Segundo Macabbeos 1:1",
			"Segundo Macabbeeo 1:1",
			"Segundo Maccabeos 1:1",
			"Segundo Maccabeeo 1:1",
			"Segundo Maccabbeo 1:1",
			"Segundo Macabeos 1:1",
			"Segundo Macabeeo 1:1",
			"Segundo Macabbeo 1:1",
			"Segundo Maccabeo 1:1",
			"Segundo Macabeo 1:1",
			"Segundo. Maccabbeeos 1:1",
			"Segundo. Macabbeeos 1:1",
			"Segundo. Maccabeeos 1:1",
			"Segundo. Maccabbeos 1:1",
			"Segundo. Maccabbeeo 1:1",
			"Segundo. Macabeeos 1:1",
			"Segundo. Macabbeos 1:1",
			"Segundo. Macabbeeo 1:1",
			"Segundo. Maccabeos 1:1",
			"Segundo. Maccabeeo 1:1",
			"Segundo. Maccabbeo 1:1",
			"Segundo. Macabeos 1:1",
			"Segundo. Macabeeo 1:1",
			"Segundo. Macabbeo 1:1",
			"Segundo. Maccabeo 1:1",
			"Segundo. Macabeo 1:1",
			"2 Macc 1:1",
			"2 Mac 1:1",
			"2Macc 1:1",
			"2 Mc 1:1",
			"2 M 1:1",
			"II. Libro. de los Machab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (spa)", () => {
		assert.equal(p.parse("3.º Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.º. Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3º. Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3.o. Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3o. Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercer. Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Maccabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Macabbeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Maccabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Maccabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Maccabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Macabeeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Macabbeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Macabbeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Maccabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Maccabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Maccabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Macabeos 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Macabeeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Macabbeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Maccabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tercero. Macabeo 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Macc 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mac 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mc 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 M 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (spa)", () => {
		const samples = [
			"3.º Maccabbeeos 1:1",
			"3.º Macabbeeos 1:1",
			"3.º Maccabeeos 1:1",
			"3.º Maccabbeos 1:1",
			"3.º Maccabbeeo 1:1",
			"3.º Macabeeos 1:1",
			"3.º Macabbeos 1:1",
			"3.º Macabbeeo 1:1",
			"3.º Maccabeos 1:1",
			"3.º Maccabeeo 1:1",
			"3.º Maccabbeo 1:1",
			"3.º Macabeos 1:1",
			"3.º Macabeeo 1:1",
			"3.º Macabbeo 1:1",
			"3.º Maccabeo 1:1",
			"3.º Macabeo 1:1",
			"3.º. Maccabbeeos 1:1",
			"3.º. Macabbeeos 1:1",
			"3.º. Maccabeeos 1:1",
			"3.º. Maccabbeos 1:1",
			"3.º. Maccabbeeo 1:1",
			"3.º. Macabeeos 1:1",
			"3.º. Macabbeos 1:1",
			"3.º. Macabbeeo 1:1",
			"3.º. Maccabeos 1:1",
			"3.º. Maccabeeo 1:1",
			"3.º. Maccabbeo 1:1",
			"3.º. Macabeos 1:1",
			"3.º. Macabeeo 1:1",
			"3.º. Macabbeo 1:1",
			"3.º. Maccabeo 1:1",
			"3.º. Macabeo 1:1",
			"3º Maccabbeeos 1:1",
			"3º Macabbeeos 1:1",
			"3º Maccabeeos 1:1",
			"3º Maccabbeos 1:1",
			"3º Maccabbeeo 1:1",
			"3º Macabeeos 1:1",
			"3º Macabbeos 1:1",
			"3º Macabbeeo 1:1",
			"3º Maccabeos 1:1",
			"3º Maccabeeo 1:1",
			"3º Maccabbeo 1:1",
			"3º Macabeos 1:1",
			"3º Macabeeo 1:1",
			"3º Macabbeo 1:1",
			"3º Maccabeo 1:1",
			"3º Macabeo 1:1",
			"3º. Maccabbeeos 1:1",
			"3º. Macabbeeos 1:1",
			"3º. Maccabeeos 1:1",
			"3º. Maccabbeos 1:1",
			"3º. Maccabbeeo 1:1",
			"3º. Macabeeos 1:1",
			"3º. Macabbeos 1:1",
			"3º. Macabbeeo 1:1",
			"3º. Maccabeos 1:1",
			"3º. Maccabeeo 1:1",
			"3º. Maccabbeo 1:1",
			"3º. Macabeos 1:1",
			"3º. Macabeeo 1:1",
			"3º. Macabbeo 1:1",
			"3º. Maccabeo 1:1",
			"3º. Macabeo 1:1",
			"3.o Maccabbeeos 1:1",
			"3.o Macabbeeos 1:1",
			"3.o Maccabeeos 1:1",
			"3.o Maccabbeos 1:1",
			"3.o Maccabbeeo 1:1",
			"3.o Macabeeos 1:1",
			"3.o Macabbeos 1:1",
			"3.o Macabbeeo 1:1",
			"3.o Maccabeos 1:1",
			"3.o Maccabeeo 1:1",
			"3.o Maccabbeo 1:1",
			"3.o Macabeos 1:1",
			"3.o Macabeeo 1:1",
			"3.o Macabbeo 1:1",
			"3.o Maccabeo 1:1",
			"3.o Macabeo 1:1",
			"3.o. Maccabbeeos 1:1",
			"3.o. Macabbeeos 1:1",
			"3.o. Maccabeeos 1:1",
			"3.o. Maccabbeos 1:1",
			"3.o. Maccabbeeo 1:1",
			"3.o. Macabeeos 1:1",
			"3.o. Macabbeos 1:1",
			"3.o. Macabbeeo 1:1",
			"3.o. Maccabeos 1:1",
			"3.o. Maccabeeo 1:1",
			"3.o. Maccabbeo 1:1",
			"3.o. Macabeos 1:1",
			"3.o. Macabeeo 1:1",
			"3.o. Macabbeo 1:1",
			"3.o. Maccabeo 1:1",
			"3.o. Macabeo 1:1",
			"3o Maccabbeeos 1:1",
			"3o Macabbeeos 1:1",
			"3o Maccabeeos 1:1",
			"3o Maccabbeos 1:1",
			"3o Maccabbeeo 1:1",
			"3o Macabeeos 1:1",
			"3o Macabbeos 1:1",
			"3o Macabbeeo 1:1",
			"3o Maccabeos 1:1",
			"3o Maccabeeo 1:1",
			"3o Maccabbeo 1:1",
			"3o Macabeos 1:1",
			"3o Macabeeo 1:1",
			"3o Macabbeo 1:1",
			"3o Maccabeo 1:1",
			"3o Macabeo 1:1",
			"3o. Maccabbeeos 1:1",
			"3o. Macabbeeos 1:1",
			"3o. Maccabeeos 1:1",
			"3o. Maccabbeos 1:1",
			"3o. Maccabbeeo 1:1",
			"3o. Macabeeos 1:1",
			"3o. Macabbeos 1:1",
			"3o. Macabbeeo 1:1",
			"3o. Maccabeos 1:1",
			"3o. Maccabeeo 1:1",
			"3o. Maccabbeo 1:1",
			"3o. Macabeos 1:1",
			"3o. Macabeeo 1:1",
			"3o. Macabbeo 1:1",
			"3o. Maccabeo 1:1",
			"3o. Macabeo 1:1",
			"3 Maccabbeeos 1:1",
			"3 Macabbeeos 1:1",
			"3 Maccabeeos 1:1",
			"3 Maccabbeos 1:1",
			"3 Maccabbeeo 1:1",
			"3 Macabeeos 1:1",
			"3 Macabbeos 1:1",
			"3 Macabbeeo 1:1",
			"3 Maccabeos 1:1",
			"3 Maccabeeo 1:1",
			"3 Maccabbeo 1:1",
			"3 Macabeos 1:1",
			"3 Macabeeo 1:1",
			"3 Macabbeo 1:1",
			"3 Maccabeo 1:1",
			"3 Macabeo 1:1",
			"3. Maccabbeeos 1:1",
			"3. Macabbeeos 1:1",
			"3. Maccabeeos 1:1",
			"3. Maccabbeos 1:1",
			"3. Maccabbeeo 1:1",
			"3. Macabeeos 1:1",
			"3. Macabbeos 1:1",
			"3. Macabbeeo 1:1",
			"3. Maccabeos 1:1",
			"3. Maccabeeo 1:1",
			"3. Maccabbeo 1:1",
			"3. Macabeos 1:1",
			"3. Macabeeo 1:1",
			"3. Macabbeo 1:1",
			"3. Maccabeo 1:1",
			"3. Macabeo 1:1",
			"III Maccabbeeos 1:1",
			"III Macabbeeos 1:1",
			"III Maccabeeos 1:1",
			"III Maccabbeos 1:1",
			"III Maccabbeeo 1:1",
			"III Macabeeos 1:1",
			"III Macabbeos 1:1",
			"III Macabbeeo 1:1",
			"III Maccabeos 1:1",
			"III Maccabeeo 1:1",
			"III Maccabbeo 1:1",
			"III Macabeos 1:1",
			"III Macabeeo 1:1",
			"III Macabbeo 1:1",
			"III Maccabeo 1:1",
			"III Macabeo 1:1",
			"III. Maccabbeeos 1:1",
			"III. Macabbeeos 1:1",
			"III. Maccabeeos 1:1",
			"III. Maccabbeos 1:1",
			"III. Maccabbeeo 1:1",
			"III. Macabeeos 1:1",
			"III. Macabbeos 1:1",
			"III. Macabbeeo 1:1",
			"III. Maccabeos 1:1",
			"III. Maccabeeo 1:1",
			"III. Maccabbeo 1:1",
			"III. Macabeos 1:1",
			"III. Macabeeo 1:1",
			"III. Macabbeo 1:1",
			"III. Maccabeo 1:1",
			"III. Macabeo 1:1",
			"Tercer Maccabbeeos 1:1",
			"Tercer Macabbeeos 1:1",
			"Tercer Maccabeeos 1:1",
			"Tercer Maccabbeos 1:1",
			"Tercer Maccabbeeo 1:1",
			"Tercer Macabeeos 1:1",
			"Tercer Macabbeos 1:1",
			"Tercer Macabbeeo 1:1",
			"Tercer Maccabeos 1:1",
			"Tercer Maccabeeo 1:1",
			"Tercer Maccabbeo 1:1",
			"Tercer Macabeos 1:1",
			"Tercer Macabeeo 1:1",
			"Tercer Macabbeo 1:1",
			"Tercer Maccabeo 1:1",
			"Tercer Macabeo 1:1",
			"Tercer. Maccabbeeos 1:1",
			"Tercer. Macabbeeos 1:1",
			"Tercer. Maccabeeos 1:1",
			"Tercer. Maccabbeos 1:1",
			"Tercer. Maccabbeeo 1:1",
			"Tercer. Macabeeos 1:1",
			"Tercer. Macabbeos 1:1",
			"Tercer. Macabbeeo 1:1",
			"Tercer. Maccabeos 1:1",
			"Tercer. Maccabeeo 1:1",
			"Tercer. Maccabbeo 1:1",
			"Tercer. Macabeos 1:1",
			"Tercer. Macabeeo 1:1",
			"Tercer. Macabbeo 1:1",
			"Tercer. Maccabeo 1:1",
			"Tercer. Macabeo 1:1",
			"Tercero Maccabbeeos 1:1",
			"Tercero Macabbeeos 1:1",
			"Tercero Maccabeeos 1:1",
			"Tercero Maccabbeos 1:1",
			"Tercero Maccabbeeo 1:1",
			"Tercero Macabeeos 1:1",
			"Tercero Macabbeos 1:1",
			"Tercero Macabbeeo 1:1",
			"Tercero Maccabeos 1:1",
			"Tercero Maccabeeo 1:1",
			"Tercero Maccabbeo 1:1",
			"Tercero Macabeos 1:1",
			"Tercero Macabeeo 1:1",
			"Tercero Macabbeo 1:1",
			"Tercero Maccabeo 1:1",
			"Tercero Macabeo 1:1",
			"Tercero. Maccabbeeos 1:1",
			"Tercero. Macabbeeos 1:1",
			"Tercero. Maccabeeos 1:1",
			"Tercero. Maccabbeos 1:1",
			"Tercero. Maccabbeeo 1:1",
			"Tercero. Macabeeos 1:1",
			"Tercero. Macabbeos 1:1",
			"Tercero. Macabbeeo 1:1",
			"Tercero. Maccabeos 1:1",
			"Tercero. Maccabeeo 1:1",
			"Tercero. Maccabbeo 1:1",
			"Tercero. Macabeos 1:1",
			"Tercero. Macabeeo 1:1",
			"Tercero. Macabbeo 1:1",
			"Tercero. Maccabeo 1:1",
			"Tercero. Macabeo 1:1",
			"3 Macc 1:1",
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
describe("Localized book 4Macc (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (spa)", () => {
		assert.equal(p.parse("4.º Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.º. Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4º. Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4.o. Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4o. Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Maccabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Macabbeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Maccabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Maccabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Maccabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Macabeeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Macabbeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Macabbeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Maccabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Maccabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Maccabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Macabeos 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Macabeeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Macabbeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Maccabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Cuarto. Macabeo 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Macc 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mac 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mc 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 M 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (spa)", () => {
		const samples = [
			"4.º Maccabbeeos 1:1",
			"4.º Macabbeeos 1:1",
			"4.º Maccabeeos 1:1",
			"4.º Maccabbeos 1:1",
			"4.º Maccabbeeo 1:1",
			"4.º Macabeeos 1:1",
			"4.º Macabbeos 1:1",
			"4.º Macabbeeo 1:1",
			"4.º Maccabeos 1:1",
			"4.º Maccabeeo 1:1",
			"4.º Maccabbeo 1:1",
			"4.º Macabeos 1:1",
			"4.º Macabeeo 1:1",
			"4.º Macabbeo 1:1",
			"4.º Maccabeo 1:1",
			"4.º Macabeo 1:1",
			"4.º. Maccabbeeos 1:1",
			"4.º. Macabbeeos 1:1",
			"4.º. Maccabeeos 1:1",
			"4.º. Maccabbeos 1:1",
			"4.º. Maccabbeeo 1:1",
			"4.º. Macabeeos 1:1",
			"4.º. Macabbeos 1:1",
			"4.º. Macabbeeo 1:1",
			"4.º. Maccabeos 1:1",
			"4.º. Maccabeeo 1:1",
			"4.º. Maccabbeo 1:1",
			"4.º. Macabeos 1:1",
			"4.º. Macabeeo 1:1",
			"4.º. Macabbeo 1:1",
			"4.º. Maccabeo 1:1",
			"4.º. Macabeo 1:1",
			"4º Maccabbeeos 1:1",
			"4º Macabbeeos 1:1",
			"4º Maccabeeos 1:1",
			"4º Maccabbeos 1:1",
			"4º Maccabbeeo 1:1",
			"4º Macabeeos 1:1",
			"4º Macabbeos 1:1",
			"4º Macabbeeo 1:1",
			"4º Maccabeos 1:1",
			"4º Maccabeeo 1:1",
			"4º Maccabbeo 1:1",
			"4º Macabeos 1:1",
			"4º Macabeeo 1:1",
			"4º Macabbeo 1:1",
			"4º Maccabeo 1:1",
			"4º Macabeo 1:1",
			"4º. Maccabbeeos 1:1",
			"4º. Macabbeeos 1:1",
			"4º. Maccabeeos 1:1",
			"4º. Maccabbeos 1:1",
			"4º. Maccabbeeo 1:1",
			"4º. Macabeeos 1:1",
			"4º. Macabbeos 1:1",
			"4º. Macabbeeo 1:1",
			"4º. Maccabeos 1:1",
			"4º. Maccabeeo 1:1",
			"4º. Maccabbeo 1:1",
			"4º. Macabeos 1:1",
			"4º. Macabeeo 1:1",
			"4º. Macabbeo 1:1",
			"4º. Maccabeo 1:1",
			"4º. Macabeo 1:1",
			"4.o Maccabbeeos 1:1",
			"4.o Macabbeeos 1:1",
			"4.o Maccabeeos 1:1",
			"4.o Maccabbeos 1:1",
			"4.o Maccabbeeo 1:1",
			"4.o Macabeeos 1:1",
			"4.o Macabbeos 1:1",
			"4.o Macabbeeo 1:1",
			"4.o Maccabeos 1:1",
			"4.o Maccabeeo 1:1",
			"4.o Maccabbeo 1:1",
			"4.o Macabeos 1:1",
			"4.o Macabeeo 1:1",
			"4.o Macabbeo 1:1",
			"4.o Maccabeo 1:1",
			"4.o Macabeo 1:1",
			"4.o. Maccabbeeos 1:1",
			"4.o. Macabbeeos 1:1",
			"4.o. Maccabeeos 1:1",
			"4.o. Maccabbeos 1:1",
			"4.o. Maccabbeeo 1:1",
			"4.o. Macabeeos 1:1",
			"4.o. Macabbeos 1:1",
			"4.o. Macabbeeo 1:1",
			"4.o. Maccabeos 1:1",
			"4.o. Maccabeeo 1:1",
			"4.o. Maccabbeo 1:1",
			"4.o. Macabeos 1:1",
			"4.o. Macabeeo 1:1",
			"4.o. Macabbeo 1:1",
			"4.o. Maccabeo 1:1",
			"4.o. Macabeo 1:1",
			"4o Maccabbeeos 1:1",
			"4o Macabbeeos 1:1",
			"4o Maccabeeos 1:1",
			"4o Maccabbeos 1:1",
			"4o Maccabbeeo 1:1",
			"4o Macabeeos 1:1",
			"4o Macabbeos 1:1",
			"4o Macabbeeo 1:1",
			"4o Maccabeos 1:1",
			"4o Maccabeeo 1:1",
			"4o Maccabbeo 1:1",
			"4o Macabeos 1:1",
			"4o Macabeeo 1:1",
			"4o Macabbeo 1:1",
			"4o Maccabeo 1:1",
			"4o Macabeo 1:1",
			"4o. Maccabbeeos 1:1",
			"4o. Macabbeeos 1:1",
			"4o. Maccabeeos 1:1",
			"4o. Maccabbeos 1:1",
			"4o. Maccabbeeo 1:1",
			"4o. Macabeeos 1:1",
			"4o. Macabbeos 1:1",
			"4o. Macabbeeo 1:1",
			"4o. Maccabeos 1:1",
			"4o. Maccabeeo 1:1",
			"4o. Maccabbeo 1:1",
			"4o. Macabeos 1:1",
			"4o. Macabeeo 1:1",
			"4o. Macabbeo 1:1",
			"4o. Maccabeo 1:1",
			"4o. Macabeo 1:1",
			"4 Maccabbeeos 1:1",
			"4 Macabbeeos 1:1",
			"4 Maccabeeos 1:1",
			"4 Maccabbeos 1:1",
			"4 Maccabbeeo 1:1",
			"4 Macabeeos 1:1",
			"4 Macabbeos 1:1",
			"4 Macabbeeo 1:1",
			"4 Maccabeos 1:1",
			"4 Maccabeeo 1:1",
			"4 Maccabbeo 1:1",
			"4 Macabeos 1:1",
			"4 Macabeeo 1:1",
			"4 Macabbeo 1:1",
			"4 Maccabeo 1:1",
			"4 Macabeo 1:1",
			"4. Maccabbeeos 1:1",
			"4. Macabbeeos 1:1",
			"4. Maccabeeos 1:1",
			"4. Maccabbeos 1:1",
			"4. Maccabbeeo 1:1",
			"4. Macabeeos 1:1",
			"4. Macabbeos 1:1",
			"4. Macabbeeo 1:1",
			"4. Maccabeos 1:1",
			"4. Maccabeeo 1:1",
			"4. Maccabbeo 1:1",
			"4. Macabeos 1:1",
			"4. Macabeeo 1:1",
			"4. Macabbeo 1:1",
			"4. Maccabeo 1:1",
			"4. Macabeo 1:1",
			"IV Maccabbeeos 1:1",
			"IV Macabbeeos 1:1",
			"IV Maccabeeos 1:1",
			"IV Maccabbeos 1:1",
			"IV Maccabbeeo 1:1",
			"IV Macabeeos 1:1",
			"IV Macabbeos 1:1",
			"IV Macabbeeo 1:1",
			"IV Maccabeos 1:1",
			"IV Maccabeeo 1:1",
			"IV Maccabbeo 1:1",
			"IV Macabeos 1:1",
			"IV Macabeeo 1:1",
			"IV Macabbeo 1:1",
			"IV Maccabeo 1:1",
			"IV Macabeo 1:1",
			"IV. Maccabbeeos 1:1",
			"IV. Macabbeeos 1:1",
			"IV. Maccabeeos 1:1",
			"IV. Maccabbeos 1:1",
			"IV. Maccabbeeo 1:1",
			"IV. Macabeeos 1:1",
			"IV. Macabbeos 1:1",
			"IV. Macabbeeo 1:1",
			"IV. Maccabeos 1:1",
			"IV. Maccabeeo 1:1",
			"IV. Maccabbeo 1:1",
			"IV. Macabeos 1:1",
			"IV. Macabeeo 1:1",
			"IV. Macabbeo 1:1",
			"IV. Maccabeo 1:1",
			"IV. Macabeo 1:1",
			"Cuarto Maccabbeeos 1:1",
			"Cuarto Macabbeeos 1:1",
			"Cuarto Maccabeeos 1:1",
			"Cuarto Maccabbeos 1:1",
			"Cuarto Maccabbeeo 1:1",
			"Cuarto Macabeeos 1:1",
			"Cuarto Macabbeos 1:1",
			"Cuarto Macabbeeo 1:1",
			"Cuarto Maccabeos 1:1",
			"Cuarto Maccabeeo 1:1",
			"Cuarto Maccabbeo 1:1",
			"Cuarto Macabeos 1:1",
			"Cuarto Macabeeo 1:1",
			"Cuarto Macabbeo 1:1",
			"Cuarto Maccabeo 1:1",
			"Cuarto Macabeo 1:1",
			"Cuarto. Maccabbeeos 1:1",
			"Cuarto. Macabbeeos 1:1",
			"Cuarto. Maccabeeos 1:1",
			"Cuarto. Maccabbeos 1:1",
			"Cuarto. Maccabbeeo 1:1",
			"Cuarto. Macabeeos 1:1",
			"Cuarto. Macabbeos 1:1",
			"Cuarto. Macabbeeo 1:1",
			"Cuarto. Maccabeos 1:1",
			"Cuarto. Maccabeeo 1:1",
			"Cuarto. Maccabbeo 1:1",
			"Cuarto. Macabeos 1:1",
			"Cuarto. Macabeeo 1:1",
			"Cuarto. Macabbeo 1:1",
			"Cuarto. Maccabeo 1:1",
			"Cuarto. Macabeo 1:1",
			"4 Macc 1:1",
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
describe("Localized book Mark (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (spa)", () => {
		assert.equal(p.parse("El Evangelio de Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Evangelio de Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("San Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("S. Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("El Evangelio. segvn S. Marcos. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (spa)", () => {
		const samples = [
			"El Evangelio de Marcos 1:1",
			"Evangelio de Marcos 1:1",
			"San Marcos 1:1",
			"Marcos 1:1",
			"Mrcos 1:1",
			"Marc 1:1",
			"Mark 1:1",
			"Mar 1:1",
			"Mrc 1:1",
			"Mc 1:1",
			"Mr 1:1",
			"S. Marcos 1:1",
			"El Evangelio. segvn S. Marcos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (spa)", () => {
		assert.equal(p.parse("El Evangelio de Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Evangelio de Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("San Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("S. Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("El Evangelio. segvn S. Lvcas. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (spa)", () => {
		const samples = [
			"El Evangelio de Lucas 1:1",
			"Evangelio de Lucas 1:1",
			"San Lucas 1:1",
			"Lucas 1:1",
			"Luke 1:1",
			"Luc 1:1",
			"Lc 1:1",
			"Lu 1:1",
			"S. Lucas 1:1",
			"El Evangelio. segvn S. Lvcas. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (spa)", () => {
		assert.equal(p.parse("1.º San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º. San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º. San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º. San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º. San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º. San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º. San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o. San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o. San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o. San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o. San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o. San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o. San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer. San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer. San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer. San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero. San Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero. San Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero. San Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º. San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º. Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º. Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.º. Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º. San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º. Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º. Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1º. Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o. San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o. Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o. Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.o. Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o. San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o. Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o. Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1o. Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer. San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer. Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer. Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primer. Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero. San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero. Jaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero. Jaun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Primero. Juun 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Epist. de S. Ioan. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (spa)", () => {
		const samples = [
			"1.º San Jaan 1:1",
			"1.º San Jaun 1:1",
			"1.º San Juun 1:1",
			"1.º. San Jaan 1:1",
			"1.º. San Jaun 1:1",
			"1.º. San Juun 1:1",
			"1º San Jaan 1:1",
			"1º San Jaun 1:1",
			"1º San Juun 1:1",
			"1º. San Jaan 1:1",
			"1º. San Jaun 1:1",
			"1º. San Juun 1:1",
			"1.o San Jaan 1:1",
			"1.o San Jaun 1:1",
			"1.o San Juun 1:1",
			"1.o. San Jaan 1:1",
			"1.o. San Jaun 1:1",
			"1.o. San Juun 1:1",
			"1o San Jaan 1:1",
			"1o San Jaun 1:1",
			"1o San Juun 1:1",
			"1o. San Jaan 1:1",
			"1o. San Jaun 1:1",
			"1o. San Juun 1:1",
			"1 San Jaan 1:1",
			"1 San Jaun 1:1",
			"1 San Juun 1:1",
			"1. San Jaan 1:1",
			"1. San Jaun 1:1",
			"1. San Juun 1:1",
			"I San Jaan 1:1",
			"I San Jaun 1:1",
			"I San Juun 1:1",
			"I. San Jaan 1:1",
			"I. San Jaun 1:1",
			"I. San Juun 1:1",
			"Primer San Jaan 1:1",
			"Primer San Jaun 1:1",
			"Primer San Juun 1:1",
			"Primer. San Jaan 1:1",
			"Primer. San Jaun 1:1",
			"Primer. San Juun 1:1",
			"Primero San Jaan 1:1",
			"Primero San Jaun 1:1",
			"Primero San Juun 1:1",
			"Primero. San Jaan 1:1",
			"Primero. San Jaun 1:1",
			"Primero. San Juun 1:1",
			"1 Juan 1:1",
			"1John 1:1",
			"1 Jn 1:1",
			"1.º San Juan 1:1",
			"1.º Jaan 1:1",
			"1.º Jaun 1:1",
			"1.º Juan 1:1",
			"1.º Juun 1:1",
			"1.º. San Juan 1:1",
			"1.º. Jaan 1:1",
			"1.º. Jaun 1:1",
			"1.º. Juan 1:1",
			"1.º. Juun 1:1",
			"1º San Juan 1:1",
			"1º Jaan 1:1",
			"1º Jaun 1:1",
			"1º Juan 1:1",
			"1º Juun 1:1",
			"1º. San Juan 1:1",
			"1º. Jaan 1:1",
			"1º. Jaun 1:1",
			"1º. Juan 1:1",
			"1º. Juun 1:1",
			"1.o San Juan 1:1",
			"1.o Jaan 1:1",
			"1.o Jaun 1:1",
			"1.o Juan 1:1",
			"1.o Juun 1:1",
			"1.o. San Juan 1:1",
			"1.o. Jaan 1:1",
			"1.o. Jaun 1:1",
			"1.o. Juan 1:1",
			"1.o. Juun 1:1",
			"1o San Juan 1:1",
			"1o Jaan 1:1",
			"1o Jaun 1:1",
			"1o Juan 1:1",
			"1o Juun 1:1",
			"1o. San Juan 1:1",
			"1o. Jaan 1:1",
			"1o. Jaun 1:1",
			"1o. Juan 1:1",
			"1o. Juun 1:1",
			"1 San Juan 1:1",
			"1 Jaan 1:1",
			"1 Jaun 1:1",
			"1 Juun 1:1",
			"1. San Juan 1:1",
			"1. Jaan 1:1",
			"1. Jaun 1:1",
			"1. Juan 1:1",
			"1. Juun 1:1",
			"I San Juan 1:1",
			"I Jaan 1:1",
			"I Jaun 1:1",
			"I Juan 1:1",
			"I Juun 1:1",
			"I. San Juan 1:1",
			"I. Jaan 1:1",
			"I. Jaun 1:1",
			"I. Juan 1:1",
			"I. Juun 1:1",
			"Primer San Juan 1:1",
			"Primer Jaan 1:1",
			"Primer Jaun 1:1",
			"Primer Juan 1:1",
			"Primer Juun 1:1",
			"Primer. San Juan 1:1",
			"Primer. Jaan 1:1",
			"Primer. Jaun 1:1",
			"Primer. Juan 1:1",
			"Primer. Juun 1:1",
			"Primero San Juan 1:1",
			"Primero Jaan 1:1",
			"Primero Jaun 1:1",
			"Primero Juan 1:1",
			"Primero Juun 1:1",
			"Primero. San Juan 1:1",
			"Primero. Jaan 1:1",
			"Primero. Jaun 1:1",
			"Primero. Juan 1:1",
			"Primero. Juun 1:1",
			"I Epist. de S. Ioan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (spa)", () => {
		assert.equal(p.parse("2.º San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º. San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º. San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º. San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º. San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º. San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º. San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o. San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o. San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o. San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o. San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o. San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o. San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo. San Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo. San Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo. San Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º. San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º. Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º. Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º. Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.º. Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º. San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º. Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º. Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º. Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2º. Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o. San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o. Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o. Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o. Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.o. Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o. San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o. Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o. Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o. Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2o. Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo. San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo. Jaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo. Jaun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo. Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Segundo. Juun 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Episto. de S. Ioan. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 de Juan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (spa)", () => {
		const samples = [
			"2.º San Jaan 1:1",
			"2.º San Jaun 1:1",
			"2.º San Juun 1:1",
			"2.º. San Jaan 1:1",
			"2.º. San Jaun 1:1",
			"2.º. San Juun 1:1",
			"2º San Jaan 1:1",
			"2º San Jaun 1:1",
			"2º San Juun 1:1",
			"2º. San Jaan 1:1",
			"2º. San Jaun 1:1",
			"2º. San Juun 1:1",
			"2.o San Jaan 1:1",
			"2.o San Jaun 1:1",
			"2.o San Juun 1:1",
			"2.o. San Jaan 1:1",
			"2.o. San Jaun 1:1",
			"2.o. San Juun 1:1",
			"2o San Jaan 1:1",
			"2o San Jaun 1:1",
			"2o San Juun 1:1",
			"2o. San Jaan 1:1",
			"2o. San Jaun 1:1",
			"2o. San Juun 1:1",
			"2 San Jaan 1:1",
			"2 San Jaun 1:1",
			"2 San Juun 1:1",
			"2. San Jaan 1:1",
			"2. San Jaun 1:1",
			"2. San Juun 1:1",
			"II San Jaan 1:1",
			"II San Jaun 1:1",
			"II San Juun 1:1",
			"II. San Jaan 1:1",
			"II. San Jaun 1:1",
			"II. San Juun 1:1",
			"Segundo San Jaan 1:1",
			"Segundo San Jaun 1:1",
			"Segundo San Juun 1:1",
			"Segundo. San Jaan 1:1",
			"Segundo. San Jaun 1:1",
			"Segundo. San Juun 1:1",
			"2 Juan 1:1",
			"2John 1:1",
			"2 Jn 1:1",
			"2.º San Juan 1:1",
			"2.º Jaan 1:1",
			"2.º Jaun 1:1",
			"2.º Juan 1:1",
			"2.º Juun 1:1",
			"2.º. San Juan 1:1",
			"2.º. Jaan 1:1",
			"2.º. Jaun 1:1",
			"2.º. Juan 1:1",
			"2.º. Juun 1:1",
			"2º San Juan 1:1",
			"2º Jaan 1:1",
			"2º Jaun 1:1",
			"2º Juan 1:1",
			"2º Juun 1:1",
			"2º. San Juan 1:1",
			"2º. Jaan 1:1",
			"2º. Jaun 1:1",
			"2º. Juan 1:1",
			"2º. Juun 1:1",
			"2.o San Juan 1:1",
			"2.o Jaan 1:1",
			"2.o Jaun 1:1",
			"2.o Juan 1:1",
			"2.o Juun 1:1",
			"2.o. San Juan 1:1",
			"2.o. Jaan 1:1",
			"2.o. Jaun 1:1",
			"2.o. Juan 1:1",
			"2.o. Juun 1:1",
			"2o San Juan 1:1",
			"2o Jaan 1:1",
			"2o Jaun 1:1",
			"2o Juan 1:1",
			"2o Juun 1:1",
			"2o. San Juan 1:1",
			"2o. Jaan 1:1",
			"2o. Jaun 1:1",
			"2o. Juan 1:1",
			"2o. Juun 1:1",
			"2 San Juan 1:1",
			"2 Jaan 1:1",
			"2 Jaun 1:1",
			"2 Juun 1:1",
			"2. San Juan 1:1",
			"2. Jaan 1:1",
			"2. Jaun 1:1",
			"2. Juan 1:1",
			"2. Juun 1:1",
			"II San Juan 1:1",
			"II Jaan 1:1",
			"II Jaun 1:1",
			"II Juan 1:1",
			"II Juun 1:1",
			"II. San Juan 1:1",
			"II. Jaan 1:1",
			"II. Jaun 1:1",
			"II. Juan 1:1",
			"II. Juun 1:1",
			"Segundo San Juan 1:1",
			"Segundo Jaan 1:1",
			"Segundo Jaun 1:1",
			"Segundo Juan 1:1",
			"Segundo Juun 1:1",
			"Segundo. San Juan 1:1",
			"Segundo. Jaan 1:1",
			"Segundo. Jaun 1:1",
			"Segundo. Juan 1:1",
			"Segundo. Juun 1:1",
			"II Episto. de S. Ioan. 1:1",
			"2 de Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (spa)", () => {
		assert.equal(p.parse("3.º San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º. San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º. San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º. San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º. San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º. San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º. San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o. San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o. San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o. San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o. San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o. San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o. San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer. San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer. San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer. San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero. San Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero. San Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero. San Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º. San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º. Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º. Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º. Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.º. Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º. San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º. Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º. Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º. Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3º. Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o. San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o. Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o. Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o. Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.o. Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o. San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o. Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o. Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o. Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3o. Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer. San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer. Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer. Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer. Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercer. Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero. San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero. Jaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero. Jaun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero. Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tercero. Juun 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Episto. de S. Ioan. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 de Juan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (spa)", () => {
		const samples = [
			"3.º San Jaan 1:1",
			"3.º San Jaun 1:1",
			"3.º San Juun 1:1",
			"3.º. San Jaan 1:1",
			"3.º. San Jaun 1:1",
			"3.º. San Juun 1:1",
			"3º San Jaan 1:1",
			"3º San Jaun 1:1",
			"3º San Juun 1:1",
			"3º. San Jaan 1:1",
			"3º. San Jaun 1:1",
			"3º. San Juun 1:1",
			"3.o San Jaan 1:1",
			"3.o San Jaun 1:1",
			"3.o San Juun 1:1",
			"3.o. San Jaan 1:1",
			"3.o. San Jaun 1:1",
			"3.o. San Juun 1:1",
			"3o San Jaan 1:1",
			"3o San Jaun 1:1",
			"3o San Juun 1:1",
			"3o. San Jaan 1:1",
			"3o. San Jaun 1:1",
			"3o. San Juun 1:1",
			"3 San Jaan 1:1",
			"3 San Jaun 1:1",
			"3 San Juun 1:1",
			"3. San Jaan 1:1",
			"3. San Jaun 1:1",
			"3. San Juun 1:1",
			"III San Jaan 1:1",
			"III San Jaun 1:1",
			"III San Juun 1:1",
			"III. San Jaan 1:1",
			"III. San Jaun 1:1",
			"III. San Juun 1:1",
			"Tercer San Jaan 1:1",
			"Tercer San Jaun 1:1",
			"Tercer San Juun 1:1",
			"Tercer. San Jaan 1:1",
			"Tercer. San Jaun 1:1",
			"Tercer. San Juun 1:1",
			"Tercero San Jaan 1:1",
			"Tercero San Jaun 1:1",
			"Tercero San Juun 1:1",
			"Tercero. San Jaan 1:1",
			"Tercero. San Jaun 1:1",
			"Tercero. San Juun 1:1",
			"3 Juan 1:1",
			"3John 1:1",
			"3 Jn 1:1",
			"3.º San Juan 1:1",
			"3.º Jaan 1:1",
			"3.º Jaun 1:1",
			"3.º Juan 1:1",
			"3.º Juun 1:1",
			"3.º. San Juan 1:1",
			"3.º. Jaan 1:1",
			"3.º. Jaun 1:1",
			"3.º. Juan 1:1",
			"3.º. Juun 1:1",
			"3º San Juan 1:1",
			"3º Jaan 1:1",
			"3º Jaun 1:1",
			"3º Juan 1:1",
			"3º Juun 1:1",
			"3º. San Juan 1:1",
			"3º. Jaan 1:1",
			"3º. Jaun 1:1",
			"3º. Juan 1:1",
			"3º. Juun 1:1",
			"3.o San Juan 1:1",
			"3.o Jaan 1:1",
			"3.o Jaun 1:1",
			"3.o Juan 1:1",
			"3.o Juun 1:1",
			"3.o. San Juan 1:1",
			"3.o. Jaan 1:1",
			"3.o. Jaun 1:1",
			"3.o. Juan 1:1",
			"3.o. Juun 1:1",
			"3o San Juan 1:1",
			"3o Jaan 1:1",
			"3o Jaun 1:1",
			"3o Juan 1:1",
			"3o Juun 1:1",
			"3o. San Juan 1:1",
			"3o. Jaan 1:1",
			"3o. Jaun 1:1",
			"3o. Juan 1:1",
			"3o. Juun 1:1",
			"3 San Juan 1:1",
			"3 Jaan 1:1",
			"3 Jaun 1:1",
			"3 Juun 1:1",
			"3. San Juan 1:1",
			"3. Jaan 1:1",
			"3. Jaun 1:1",
			"3. Juan 1:1",
			"3. Juun 1:1",
			"III San Juan 1:1",
			"III Jaan 1:1",
			"III Jaun 1:1",
			"III Juan 1:1",
			"III Juun 1:1",
			"III. San Juan 1:1",
			"III. Jaan 1:1",
			"III. Jaun 1:1",
			"III. Juan 1:1",
			"III. Juun 1:1",
			"Tercer San Juan 1:1",
			"Tercer Jaan 1:1",
			"Tercer Jaun 1:1",
			"Tercer Juan 1:1",
			"Tercer Juun 1:1",
			"Tercer. San Juan 1:1",
			"Tercer. Jaan 1:1",
			"Tercer. Jaun 1:1",
			"Tercer. Juan 1:1",
			"Tercer. Juun 1:1",
			"Tercero San Juan 1:1",
			"Tercero Jaan 1:1",
			"Tercero Jaun 1:1",
			"Tercero Juan 1:1",
			"Tercero Juun 1:1",
			"Tercero. San Juan 1:1",
			"Tercero. Jaan 1:1",
			"Tercero. Jaun 1:1",
			"Tercero. Juan 1:1",
			"Tercero. Juun 1:1",
			"III Episto. de S. Ioan. 1:1",
			"3 de Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (spa)", () => {
		assert.equal(p.parse("San Juan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jaan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jaun 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Juan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Juun 1:1").osis(), "John.1.1");
		assert.equal(p.parse("S. Juan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("EL EVANGELIO. SEGVN S. IOAN. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("El Evangelio de Jaan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("El Evangelio de Jaun 1:1").osis(), "John.1.1");
		assert.equal(p.parse("El Evangelio de Juan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("El Evangelio de Juun 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (spa)", () => {
		const samples = [
			"San Juan 1:1",
			"Jaan 1:1",
			"Jaun 1:1",
			"Juan 1:1",
			"Juun 1:1",
			"S. Juan 1:1",
			"EL EVANGELIO. SEGVN S. IOAN. 1:1",
			"El Evangelio de Jaan 1:1",
			"El Evangelio de Jaun 1:1",
			"El Evangelio de Juan 1:1",
			"El Evangelio de Juun 1:1",
			"John 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (spa)", () => {
		assert.equal(p.parse("Los Hechos de los Apóstoles 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hechos de los Apóstoles 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Los Hechos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hechos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hech 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hch 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hec 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hc 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Actos de los Apostoles. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (spa)", () => {
		const samples = [
			"Los Hechos de los Apóstoles 1:1",
			"Hechos de los Apóstoles 1:1",
			"Los Hechos 1:1",
			"Hechos 1:1",
			"Acts 1:1",
			"Hech 1:1",
			"Hch 1:1",
			"Hec 1:1",
			"Hc 1:1",
			"Actos de los Apostoles. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (spa)", () => {
		assert.equal(p.parse("Romanos 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romano 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rmns 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roms 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rms 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rmn 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ros 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("S. Pavlo a los Romanos. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (spa)", () => {
		const samples = [
			"Romanos 1:1",
			"Romano 1:1",
			"Rmns 1:1",
			"Roms 1:1",
			"Rms 1:1",
			"Rmn 1:1",
			"Rom 1:1",
			"Ros 1:1",
			"Rm 1:1",
			"Ro 1:1",
			"S. Pavlo a los Romanos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (spa)", () => {
		assert.equal(p.parse("1.º Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1.º. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1º Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1º. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1.o Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1.o. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1o Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1o. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Primer Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Primer. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Primero Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Primero. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corini 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("S. Pavlo a los Corint. I. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (spa)", () => {
		const samples = [
			"1.º Corintios 1:1",
			"1.º. Corintios 1:1",
			"1º Corintios 1:1",
			"1º. Corintios 1:1",
			"1.o Corintios 1:1",
			"1.o. Corintios 1:1",
			"1o Corintios 1:1",
			"1o. Corintios 1:1",
			"1 Corintios 1:1",
			"1. Corintios 1:1",
			"I Corintios 1:1",
			"I. Corintios 1:1",
			"Primer Corintios 1:1",
			"Primer. Corintios 1:1",
			"Primero Corintios 1:1",
			"Primero. Corintios 1:1",
			"1 Corinti 1:1",
			"1 Corini 1:1",
			"1 Corint 1:1",
			"1 Corin 1:1",
			"1 Cor 1:1",
			"1 Co 1:1",
			"1Cor 1:1",
			"S. Pavlo a los Corint. I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (spa)", () => {
		assert.equal(p.parse("2.º Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2.º. Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2º Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2º. Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2.o Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2.o. Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2o Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2o. Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Segundo Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Segundo. Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corini 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("S. Pavlo a los Corint. II. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (spa)", () => {
		const samples = [
			"2.º Corintios 1:1",
			"2.º. Corintios 1:1",
			"2º Corintios 1:1",
			"2º. Corintios 1:1",
			"2.o Corintios 1:1",
			"2.o. Corintios 1:1",
			"2o Corintios 1:1",
			"2o. Corintios 1:1",
			"2 Corintios 1:1",
			"2. Corintios 1:1",
			"II Corintios 1:1",
			"II. Corintios 1:1",
			"Segundo Corintios 1:1",
			"Segundo. Corintios 1:1",
			"2 Corinti 1:1",
			"2 Corini 1:1",
			"2 Corint 1:1",
			"2 Corin 1:1",
			"2 Cor 1:1",
			"2 Co 1:1",
			"2Cor 1:1",
			"S. Pavlo a los Corint. II. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (spa)", () => {
		assert.equal(p.parse("Gálatas 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gálat 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gál 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gá 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("S. Pavlo a los Galatas. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (spa)", () => {
		const samples = [
			"Gálatas 1:1",
			"Gálat 1:1",
			"Gal 1:1",
			"Gál 1:1",
			"Gá 1:1",
			"S. Pavlo a los Galatas. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (spa)", () => {
		assert.equal(p.parse("Efesios 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efes 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("S. Pavlo a los Ephesios. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (spa)", () => {
		const samples = [
			"Efesios 1:1",
			"Efes 1:1",
			"Eph 1:1",
			"Ef 1:1",
			"S. Pavlo a los Ephesios. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (spa)", () => {
		assert.equal(p.parse("Filipenses 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("S. Pavlo a los Philipp. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (spa)", () => {
		const samples = [
			"Filipenses 1:1",
			"Filip 1:1",
			"Fili 1:1",
			"Phil 1:1",
			"Flp 1:1",
			"S. Pavlo a los Philipp. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (spa)", () => {
		assert.equal(p.parse("Colosenses 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colos 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("S. Pavlo a los Colos. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (spa)", () => {
		const samples = [
			"Colosenses 1:1",
			"Colos 1:1",
			"Col 1:1",
			"S. Pavlo a los Colos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (spa)", () => {
		assert.equal(p.parse("1.º Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.º Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.º Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.º Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.º. Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.º. Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.º. Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.º. Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1º Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1º Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1º Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1º Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1º. Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1º. Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1º. Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1º. Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.o Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.o Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.o Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.o Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.o. Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.o. Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.o. Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.o. Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1o Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1o Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1o Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1o Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1o. Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1o. Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1o. Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1o. Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primer Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primer Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primer Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primer Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primer. Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primer. Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primer. Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primer. Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primero Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primero Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primero Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primero Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primero. Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primero. Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primero. Tesalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Primero. Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ts 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("S. Pavlo a los Thess. I. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (spa)", () => {
		const samples = [
			"1.º Tesalonicenses 1:1",
			"1.º Tesalonisenses 1:1",
			"1.º Tesalonicense 1:1",
			"1.º Tesalonisense 1:1",
			"1.º. Tesalonicenses 1:1",
			"1.º. Tesalonisenses 1:1",
			"1.º. Tesalonicense 1:1",
			"1.º. Tesalonisense 1:1",
			"1º Tesalonicenses 1:1",
			"1º Tesalonisenses 1:1",
			"1º Tesalonicense 1:1",
			"1º Tesalonisense 1:1",
			"1º. Tesalonicenses 1:1",
			"1º. Tesalonisenses 1:1",
			"1º. Tesalonicense 1:1",
			"1º. Tesalonisense 1:1",
			"1.o Tesalonicenses 1:1",
			"1.o Tesalonisenses 1:1",
			"1.o Tesalonicense 1:1",
			"1.o Tesalonisense 1:1",
			"1.o. Tesalonicenses 1:1",
			"1.o. Tesalonisenses 1:1",
			"1.o. Tesalonicense 1:1",
			"1.o. Tesalonisense 1:1",
			"1o Tesalonicenses 1:1",
			"1o Tesalonisenses 1:1",
			"1o Tesalonicense 1:1",
			"1o Tesalonisense 1:1",
			"1o. Tesalonicenses 1:1",
			"1o. Tesalonisenses 1:1",
			"1o. Tesalonicense 1:1",
			"1o. Tesalonisense 1:1",
			"1 Tesalonicenses 1:1",
			"1 Tesalonisenses 1:1",
			"1 Tesalonicense 1:1",
			"1 Tesalonisense 1:1",
			"1. Tesalonicenses 1:1",
			"1. Tesalonisenses 1:1",
			"1. Tesalonicense 1:1",
			"1. Tesalonisense 1:1",
			"I Tesalonicenses 1:1",
			"I Tesalonisenses 1:1",
			"I Tesalonicense 1:1",
			"I Tesalonisense 1:1",
			"I. Tesalonicenses 1:1",
			"I. Tesalonisenses 1:1",
			"I. Tesalonicense 1:1",
			"I. Tesalonisense 1:1",
			"Primer Tesalonicenses 1:1",
			"Primer Tesalonisenses 1:1",
			"Primer Tesalonicense 1:1",
			"Primer Tesalonisense 1:1",
			"Primer. Tesalonicenses 1:1",
			"Primer. Tesalonisenses 1:1",
			"Primer. Tesalonicense 1:1",
			"Primer. Tesalonisense 1:1",
			"Primero Tesalonicenses 1:1",
			"Primero Tesalonisenses 1:1",
			"Primero Tesalonicense 1:1",
			"Primero Tesalonisense 1:1",
			"Primero. Tesalonicenses 1:1",
			"Primero. Tesalonisenses 1:1",
			"Primero. Tesalonicense 1:1",
			"Primero. Tesalonisense 1:1",
			"1 Thess 1:1",
			"1Thess 1:1",
			"1 Tes 1:1",
			"1 Ts 1:1",
			"S. Pavlo a los Thess. I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (spa)", () => {
		assert.equal(p.parse("2.º Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.º Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.º Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.º Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.º. Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.º. Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.º. Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.º. Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2º Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2º Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2º Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2º Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2º. Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2º. Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2º. Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2º. Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.o Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.o Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.o Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.o Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.o. Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.o. Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.o. Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.o. Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2o Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2o Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2o Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2o Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2o. Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2o. Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2o. Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2o. Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Segundo Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Segundo Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Segundo Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Segundo Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Segundo. Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Segundo. Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Segundo. Tesalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Segundo. Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ts 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("S. Pavlo a los Thess. II. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (spa)", () => {
		const samples = [
			"2.º Tesalonicenses 1:1",
			"2.º Tesalonisenses 1:1",
			"2.º Tesalonicense 1:1",
			"2.º Tesalonisense 1:1",
			"2.º. Tesalonicenses 1:1",
			"2.º. Tesalonisenses 1:1",
			"2.º. Tesalonicense 1:1",
			"2.º. Tesalonisense 1:1",
			"2º Tesalonicenses 1:1",
			"2º Tesalonisenses 1:1",
			"2º Tesalonicense 1:1",
			"2º Tesalonisense 1:1",
			"2º. Tesalonicenses 1:1",
			"2º. Tesalonisenses 1:1",
			"2º. Tesalonicense 1:1",
			"2º. Tesalonisense 1:1",
			"2.o Tesalonicenses 1:1",
			"2.o Tesalonisenses 1:1",
			"2.o Tesalonicense 1:1",
			"2.o Tesalonisense 1:1",
			"2.o. Tesalonicenses 1:1",
			"2.o. Tesalonisenses 1:1",
			"2.o. Tesalonicense 1:1",
			"2.o. Tesalonisense 1:1",
			"2o Tesalonicenses 1:1",
			"2o Tesalonisenses 1:1",
			"2o Tesalonicense 1:1",
			"2o Tesalonisense 1:1",
			"2o. Tesalonicenses 1:1",
			"2o. Tesalonisenses 1:1",
			"2o. Tesalonicense 1:1",
			"2o. Tesalonisense 1:1",
			"2 Tesalonicenses 1:1",
			"2 Tesalonisenses 1:1",
			"2 Tesalonicense 1:1",
			"2 Tesalonisense 1:1",
			"2. Tesalonicenses 1:1",
			"2. Tesalonisenses 1:1",
			"2. Tesalonicense 1:1",
			"2. Tesalonisense 1:1",
			"II Tesalonicenses 1:1",
			"II Tesalonisenses 1:1",
			"II Tesalonicense 1:1",
			"II Tesalonisense 1:1",
			"II. Tesalonicenses 1:1",
			"II. Tesalonisenses 1:1",
			"II. Tesalonicense 1:1",
			"II. Tesalonisense 1:1",
			"Segundo Tesalonicenses 1:1",
			"Segundo Tesalonisenses 1:1",
			"Segundo Tesalonicense 1:1",
			"Segundo Tesalonisense 1:1",
			"Segundo. Tesalonicenses 1:1",
			"Segundo. Tesalonisenses 1:1",
			"Segundo. Tesalonicense 1:1",
			"Segundo. Tesalonisense 1:1",
			"2 Thess 1:1",
			"2Thess 1:1",
			"2 Tes 1:1",
			"2 Ts 1:1",
			"S. Pavlo a los Thess. II. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (spa)", () => {
		assert.equal(p.parse("1.º Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1.º. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1º Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1º. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1.o Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1.o. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1o Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1o. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Primer Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Primer. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Primero Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Primero. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("S. Pavlo a Timotheo. I. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (spa)", () => {
		const samples = [
			"1.º Timoteo 1:1",
			"1.º. Timoteo 1:1",
			"1º Timoteo 1:1",
			"1º. Timoteo 1:1",
			"1.o Timoteo 1:1",
			"1.o. Timoteo 1:1",
			"1o Timoteo 1:1",
			"1o. Timoteo 1:1",
			"1 Timoteo 1:1",
			"1. Timoteo 1:1",
			"I Timoteo 1:1",
			"I. Timoteo 1:1",
			"Primer Timoteo 1:1",
			"Primer. Timoteo 1:1",
			"Primero Timoteo 1:1",
			"Primero. Timoteo 1:1",
			"1 Tim 1:1",
			"1 Ti 1:1",
			"1 Tm 1:1",
			"1Tim 1:1",
			"S. Pavlo a Timotheo. I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (spa)", () => {
		assert.equal(p.parse("2.º Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2.º. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2º Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2º. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2.o Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2.o. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2o Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2o. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Segundo Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Segundo. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("S. Pavlo a Timotheo II. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (spa)", () => {
		const samples = [
			"2.º Timoteo 1:1",
			"2.º. Timoteo 1:1",
			"2º Timoteo 1:1",
			"2º. Timoteo 1:1",
			"2.o Timoteo 1:1",
			"2.o. Timoteo 1:1",
			"2o Timoteo 1:1",
			"2o. Timoteo 1:1",
			"2 Timoteo 1:1",
			"2. Timoteo 1:1",
			"II Timoteo 1:1",
			"II. Timoteo 1:1",
			"Segundo Timoteo 1:1",
			"Segundo. Timoteo 1:1",
			"2 Tim 1:1",
			"2 Ti 1:1",
			"2 Tm 1:1",
			"2Tim 1:1",
			"S. Pavlo a Timotheo II. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (spa)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ti 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tt 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("S. Pavlo a Tito. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (spa)", () => {
		const samples = [
			"Titus 1:1",
			"Tito 1:1",
			"Tit 1:1",
			"Ti 1:1",
			"Tt 1:1",
			"S. Pavlo a Tito. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (spa)", () => {
		assert.equal(p.parse("Filemón 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flmn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fmn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("S. Pavlo a Philemon. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (spa)", () => {
		const samples = [
			"Filemón 1:1",
			"Filem 1:1",
			"Flmn 1:1",
			"Phlm 1:1",
			"Flm 1:1",
			"Fmn 1:1",
			"S. Pavlo a Philemon. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (spa)", () => {
		assert.equal(p.parse("Hebeees 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebeeos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebeers 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebeoes 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebeoos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebeors 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heberes 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heberos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heberrs 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heboees 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heboeos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heboers 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebooes 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebooos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heboors 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebores 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heboros 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heborrs 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrees 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebreos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrers 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebroes 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebroos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrors 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrres 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrros 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrrrs 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebees 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebeos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebers 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heboes 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heboos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebors 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebres 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebros 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrrs 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebreo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebes 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrs 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("He 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("S. Pavlo a los Hebreos. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (spa)", () => {
		const samples = [
			"Hebeees 1:1",
			"Hebeeos 1:1",
			"Hebeers 1:1",
			"Hebeoes 1:1",
			"Hebeoos 1:1",
			"Hebeors 1:1",
			"Heberes 1:1",
			"Heberos 1:1",
			"Heberrs 1:1",
			"Heboees 1:1",
			"Heboeos 1:1",
			"Heboers 1:1",
			"Hebooes 1:1",
			"Hebooos 1:1",
			"Heboors 1:1",
			"Hebores 1:1",
			"Heboros 1:1",
			"Heborrs 1:1",
			"Hebrees 1:1",
			"Hebreos 1:1",
			"Hebrers 1:1",
			"Hebroes 1:1",
			"Hebroos 1:1",
			"Hebrors 1:1",
			"Hebrres 1:1",
			"Hebrros 1:1",
			"Hebrrrs 1:1",
			"Hebees 1:1",
			"Hebeos 1:1",
			"Hebers 1:1",
			"Heboes 1:1",
			"Heboos 1:1",
			"Hebors 1:1",
			"Hebres 1:1",
			"Hebros 1:1",
			"Hebrrs 1:1",
			"Hebreo 1:1",
			"Hebes 1:1",
			"Hebos 1:1",
			"Hebrs 1:1",
			"Hebr 1:1",
			"Heb 1:1",
			"He 1:1",
			"S. Pavlo a los Hebreos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (spa)", () => {
		assert.equal(p.parse("Santiago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Sant 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Stg 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("St 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Episto. de S. Tiago. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (spa)", () => {
		const samples = [
			"Santiago 1:1",
			"Sant 1:1",
			"Jas 1:1",
			"Stg 1:1",
			"St 1:1",
			"Episto. de S. Tiago. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (spa)", () => {
		assert.equal(p.parse("1.º San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1.º Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1.º. San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1.º. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1º San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1º Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1º. San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1º. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1.o San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1.o Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1.o. San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1.o. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1o San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1o Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1o. San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1o. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Primer San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Primer Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Primer. San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Primer. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Primero San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Primero Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Primero. San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Primero. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Ped 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pd 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Epiſtola de S Pedro. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 de Pedro 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (spa)", () => {
		const samples = [
			"1.º San Pedro 1:1",
			"1.º Pedro 1:1",
			"1.º. San Pedro 1:1",
			"1.º. Pedro 1:1",
			"1º San Pedro 1:1",
			"1º Pedro 1:1",
			"1º. San Pedro 1:1",
			"1º. Pedro 1:1",
			"1.o San Pedro 1:1",
			"1.o Pedro 1:1",
			"1.o. San Pedro 1:1",
			"1.o. Pedro 1:1",
			"1o San Pedro 1:1",
			"1o Pedro 1:1",
			"1o. San Pedro 1:1",
			"1o. Pedro 1:1",
			"1 San Pedro 1:1",
			"1 Pedro 1:1",
			"1. San Pedro 1:1",
			"1. Pedro 1:1",
			"I San Pedro 1:1",
			"I Pedro 1:1",
			"I. San Pedro 1:1",
			"I. Pedro 1:1",
			"Primer San Pedro 1:1",
			"Primer Pedro 1:1",
			"Primer. San Pedro 1:1",
			"Primer. Pedro 1:1",
			"Primero San Pedro 1:1",
			"Primero Pedro 1:1",
			"Primero. San Pedro 1:1",
			"Primero. Pedro 1:1",
			"1 Ped 1:1",
			"1 Pd 1:1",
			"1 Pe 1:1",
			"1Pet 1:1",
			"1 P 1:1",
			"I. Epiſtola de S Pedro. 1:1",
			"1 de Pedro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (spa)", () => {
		assert.equal(p.parse("2.º San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2.º Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2.º. San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2.º. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2º San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2º Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2º. San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2º. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2.o San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2.o Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2.o. San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2.o. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2o San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2o Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2o. San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2o. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Segundo San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Segundo Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Segundo. San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Segundo. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Ped 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pd 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Epist.de S. Pedro. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 de Pedro 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (spa)", () => {
		const samples = [
			"2.º San Pedro 1:1",
			"2.º Pedro 1:1",
			"2.º. San Pedro 1:1",
			"2.º. Pedro 1:1",
			"2º San Pedro 1:1",
			"2º Pedro 1:1",
			"2º. San Pedro 1:1",
			"2º. Pedro 1:1",
			"2.o San Pedro 1:1",
			"2.o Pedro 1:1",
			"2.o. San Pedro 1:1",
			"2.o. Pedro 1:1",
			"2o San Pedro 1:1",
			"2o Pedro 1:1",
			"2o. San Pedro 1:1",
			"2o. Pedro 1:1",
			"2 San Pedro 1:1",
			"2 Pedro 1:1",
			"2. San Pedro 1:1",
			"2. Pedro 1:1",
			"II San Pedro 1:1",
			"II Pedro 1:1",
			"II. San Pedro 1:1",
			"II. Pedro 1:1",
			"Segundo San Pedro 1:1",
			"Segundo Pedro 1:1",
			"Segundo. San Pedro 1:1",
			"Segundo. Pedro 1:1",
			"2 Ped 1:1",
			"2 Pd 1:1",
			"2 Pe 1:1",
			"2Pet 1:1",
			"2 P 1:1",
			"II Epist.de S. Pedro. 1:1",
			"2 de Pedro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (spa)", () => {
		assert.equal(p.parse("San Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jdas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jd 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Epiſtola de S. Iudas. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (spa)", () => {
		const samples = [
			"San Judas 1:1",
			"Judas 1:1",
			"Jdas 1:1",
			"Jude 1:1",
			"Jud 1:1",
			"Jd 1:1",
			"Epiſtola de S. Iudas. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (spa)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobt 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobi 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tb 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobías 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobias 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (spa)", () => {
		const samples = [
			"Tobit 1:1",
			"Tobt 1:1",
			"Tobi 1:1",
			"Tob 1:1",
			"Tb 1:1",
			"Tobías 1:1",
			"Tobias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (spa)", () => {
		assert.equal(p.parse("Judit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Judt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Ivdith. 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (spa)", () => {
		const samples = [
			"Judit 1:1",
			"Jdit 1:1",
			"Judt 1:1",
			"Jdt 1:1",
			"Ivdith. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (spa)", () => {
		assert.equal(p.parse("Baruc 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Ba 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Barvch. 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (spa)", () => {
		const samples = [
			"Baruc 1:1",
			"Bar 1:1",
			"Ba 1:1",
			"Barvch. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (spa)", () => {
		assert.equal(p.parse("Susana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (spa)", () => {
		const samples = [
			"Susana 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab,Hag (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab,Hag (spa)", () => {
		assert.equal(p.parse("Ha 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab,Hag (spa)", () => {
		const samples = [
			"Ha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb,Hab (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb,Hab (spa)", () => {
		assert.equal(p.parse("Hb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb,Hab (spa)", () => {
		const samples = [
			"Hb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah,Job,Josh,Joel (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah,Job,Josh,Joel (spa)", () => {
		assert.equal(p.parse("Jo 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah,Job,Josh,Joel (spa)", () => {
		const samples = [
			"Jo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude,Judg (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude,Judg (spa)", () => {
		assert.equal(p.parse("Ju 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude,Judg (spa)", () => {
		const samples = [
			"Ju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt,Mark,Mal (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt,Mark,Mal (spa)", () => {
		assert.equal(p.parse("Ma 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt,Mark,Mal (spa)", () => {
		const samples = [
			"Ma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil,Phlm (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil,Phlm (spa)", () => {
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil,Phlm (spa)", () => {
		const samples = [
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (spa)", () => {
		assert.equal(p.parse("Titus 1:1 á 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1á2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 á 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (spa)", () => {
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
describe("Parser helper should handle verses (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (spa)", () => {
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
describe("Parser helper should handle 'and' (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (spa)", () => {
		assert.equal(p.parse("Exod 1:1 y 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 y 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 compara el 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 compara el 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 compara los 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 compara los 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (spa)", () => {
		assert.equal(p.parse("Ps 3 subtítulo, 4:2, 5:subtítulo").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
		assert.equal(p.parse("Ps 3 título, 4:2, 5:título").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
		assert.equal(p.parse("Ps 3 tít, 4:2, 5:tít").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (spa)", () => {
		assert.equal(p.parse("Rev 3y siguientes, 4:2y siguientes").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
		assert.equal(p.parse("Rev 3y sig, 4:2y sig").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (spa)", () => {
		assert.deepEqual(p.parse("Lev 1 (DHH)").osis_and_translations(), [["Lev.1","DHH"]]);
		assert.deepEqual(p.parse("Lev 1 (LBLA)").osis_and_translations(), [["Lev.1","LBLA"]]);
		assert.deepEqual(p.parse("Lev 1 (NBLH)").osis_and_translations(), [["Lev.1","NBLH"]]);
		assert.deepEqual(p.parse("Lev 1 (NTV)").osis_and_translations(), [["Lev.1","NTV"]]);
		assert.deepEqual(p.parse("Lev 1 (NVI)").osis_and_translations(), [["Lev.1","NVI"]]);
		assert.deepEqual(p.parse("Lev 1 (RVR1960)").osis_and_translations(), [["Lev.1","RVR1960"]]);
		assert.deepEqual(p.parse("Lev 1 (RVR)").osis_and_translations(), [["Lev.1","RVR"]]);
		assert.deepEqual(p.parse("Lev 1 (TLA)").osis_and_translations(), [["Lev.1","TLA"]]);
	});
});
describe("Parser helper should handle book ranges (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (spa)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1.º San Jaan á 3.º San Jaan").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (spa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (spa)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
