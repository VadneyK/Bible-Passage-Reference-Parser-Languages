import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nor.js";

describe("Localized book Gen (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (nor)", () => {
		assert.equal(p.parse("Første Mosebok 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Første Mos 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Første. Mosebok 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Første. Mos 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mosebok 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mos 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mosebok 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mos 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (nor)", () => {
		const samples = [
			"Første Mosebok 1:1",
			"Første Mos 1:1",
			"Første. Mosebok 1:1",
			"Første. Mos 1:1",
			"1 Mosebok 1:1",
			"1 Mos 1:1",
			"1. Mosebok 1:1",
			"1. Mos 1:1",
			"Genesis 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (nor)", () => {
		assert.equal(p.parse("Andre Mosebok 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Andre Mos 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Andre. Mosebok 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Andre. Mos 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mosebok 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mos 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mosebok 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mos 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Annen Mosebok 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (nor)", () => {
		const samples = [
			"Andre Mosebok 1:1",
			"Andre Mos 1:1",
			"Andre. Mosebok 1:1",
			"Andre. Mos 1:1",
			"2 Mosebok 1:1",
			"2 Mos 1:1",
			"2. Mosebok 1:1",
			"2. Mos 1:1",
			"Annen Mosebok 1:1",
			"Exod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (nor)", () => {
		assert.equal(p.parse("Tredje Mosebok 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tredje Mos 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tredje. Mosebok 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tredje. Mos 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mosebok 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mos 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mosebok 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mos 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leviticus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (nor)", () => {
		const samples = [
			"Tredje Mosebok 1:1",
			"Tredje Mos 1:1",
			"Tredje. Mosebok 1:1",
			"Tredje. Mos 1:1",
			"3 Mosebok 1:1",
			"3 Mos 1:1",
			"3. Mosebok 1:1",
			"3. Mos 1:1",
			"Leviticus 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (nor)", () => {
		assert.equal(p.parse("Fjerde Mosebok 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Fjerde Mos 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Fjerde. Mosebok 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Fjerde. Mos 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mosebok 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mos 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mosebok 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mos 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (nor)", () => {
		const samples = [
			"Fjerde Mosebok 1:1",
			"Fjerde Mos 1:1",
			"Fjerde. Mosebok 1:1",
			"Fjerde. Mos 1:1",
			"4 Mosebok 1:1",
			"4 Mos 1:1",
			"4. Mosebok 1:1",
			"4. Mos 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (nor)", () => {
		assert.equal(p.parse("Femte Mosebok 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Femte Mos 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Femte. Mosebok 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Femte. Mos 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mosebok 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mos 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mosebok 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mos 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (nor)", () => {
		const samples = [
			"Femte Mosebok 1:1",
			"Femte Mos 1:1",
			"Femte. Mosebok 1:1",
			"Femte. Mos 1:1",
			"5 Mosebok 1:1",
			"5 Mos 1:1",
			"5. Mosebok 1:1",
			"5. Mos 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (nor)", () => {
		assert.equal(p.parse("Bel og dragen i Babylon 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel og draken 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (nor)", () => {
		const samples = [
			"Bel og dragen i Babylon 1:1",
			"Bel og draken 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (nor)", () => {
		assert.equal(p.parse("Jesu Siraks sønns visdom 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Siraks bok 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirak 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (nor)", () => {
		const samples = [
			"Jesu Siraks sønns visdom 1:1",
			"Siraks bok 1:1",
			"Sirak 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (nor)", () => {
		assert.equal(p.parse("Salomos Visdom 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Visdommens bok 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Visd 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (nor)", () => {
		const samples = [
			"Salomos Visdom 1:1",
			"Visdommens bok 1:1",
			"Visd 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (nor)", () => {
		assert.equal(p.parse("Klagesangene 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Klag 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (nor)", () => {
		const samples = [
			"Klagesangene 1:1",
			"Klag 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (nor)", () => {
		assert.equal(p.parse("Jeremias brev 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Jerbr 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (nor)", () => {
		const samples = [
			"Jeremias brev 1:1",
			"EpJer 1:1",
			"Jerbr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nor)", () => {
		assert.equal(p.parse("Johannes' åpenbaring 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Johannes’ åpenbaring 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Åpenbaringsboken 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Åpenbaringen 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apenbaring 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Åpenbaring 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Åp 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nor)", () => {
		const samples = [
			"Johannes' åpenbaring 1:1",
			"Johannes’ åpenbaring 1:1",
			"Åpenbaringsboken 1:1",
			"Åpenbaringen 1:1",
			"Apenbaring 1:1",
			"Åpenbaring 1:1",
			"Rev 1:1",
			"Åp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (nor)", () => {
		assert.equal(p.parse("Manasses bønn 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Man 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (nor)", () => {
		const samples = [
			"Manasses bønn 1:1",
			"PrMan 1:1",
			"Man 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (nor)", () => {
		assert.equal(p.parse("Josvas bok 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josvas 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josva 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (nor)", () => {
		const samples = [
			"Josvas bok 1:1",
			"Josvas 1:1",
			"Josva 1:1",
			"Josh 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (nor)", () => {
		assert.equal(p.parse("Dommernes bok 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Dommernes 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Dommerne 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Dom 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (nor)", () => {
		const samples = [
			"Dommernes bok 1:1",
			"Dommernes 1:1",
			"Dommerne 1:1",
			"Judg 1:1",
			"Dom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (nor)", () => {
		assert.equal(p.parse("Ruts bok 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruts 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (nor)", () => {
		const samples = [
			"Ruts bok 1:1",
			"Ruth 1:1",
			"Ruts 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (nor)", () => {
		assert.equal(p.parse("Første Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Første. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Tredje Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3 Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Første Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Første. Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Tredje. Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3. Esra 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (nor)", () => {
		const samples = [
			"Første Esdras 1:1",
			"Første. Esdras 1:1",
			"1 Esdras 1:1",
			"1. Esdras 1:1",
			"Tredje Esra 1:1",
			"3 Esra 1:1",
			"1Esd 1:1",
			"Første Esra 1:1",
			"Første. Esra 1:1",
			"1 Esra 1:1",
			"1. Esra 1:1",
			"Tredje. Esra 1:1",
			"3. Esra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (nor)", () => {
		assert.equal(p.parse("Andre Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Andre. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Fjerde Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4 Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Fjerde. Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4. Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Andre Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Andre. Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esra 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (nor)", () => {
		const samples = [
			"Andre Esdras 1:1",
			"Andre. Esdras 1:1",
			"2 Esdras 1:1",
			"2. Esdras 1:1",
			"Fjerde Esra 1:1",
			"4 Esra 1:1",
			"2Esd 1:1",
			"Fjerde. Esra 1:1",
			"4. Esra 1:1",
			"Andre Esra 1:1",
			"Andre. Esra 1:1",
			"2 Esra 1:1",
			"2. Esra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (nor)", () => {
		assert.equal(p.parse("Esra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esras bok 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (nor)", () => {
		const samples = [
			"Esra 1:1",
			"Esras bok 1:1",
			"Esras 1:1",
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (nor)", () => {
		assert.equal(p.parse("Esaias' bok 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jesajaboken 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jesajas bok 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jesajaboka 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esaias 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jesaja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jes 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (nor)", () => {
		const samples = [
			"Esaias' bok 1:1",
			"Jesajaboken 1:1",
			"Jesajas bok 1:1",
			"Jesajaboka 1:1",
			"Esaias 1:1",
			"Jesaja 1:1",
			"Isa 1:1",
			"Jes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (nor)", () => {
		assert.equal(p.parse("Første Samuelsbok 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første. Samuelsbok 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuelsbok 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelsbok 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første Samuels 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første. Samuels 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuels 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuels 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (nor)", () => {
		const samples = [
			"Første Samuelsbok 1:1",
			"Første Samuel 1:1",
			"Første Sam 1:1",
			"Første. Samuelsbok 1:1",
			"Første. Samuel 1:1",
			"Første. Sam 1:1",
			"1 Samuelsbok 1:1",
			"1 Samuel 1:1",
			"1 Sam 1:1",
			"1. Samuelsbok 1:1",
			"1. Samuel 1:1",
			"1. Sam 1:1",
			"Første Samuels 1:1",
			"Første. Samuels 1:1",
			"1 Samuels 1:1",
			"1. Samuels 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (nor)", () => {
		assert.equal(p.parse("Andre Samuelsbok 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Andre Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Andre Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Andre. Samuelsbok 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Andre. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Andre. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuelsbok 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelsbok 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (nor)", () => {
		const samples = [
			"Andre Samuelsbok 1:1",
			"Andre Samuel 1:1",
			"Andre Sam 1:1",
			"Andre. Samuelsbok 1:1",
			"Andre. Samuel 1:1",
			"Andre. Sam 1:1",
			"2 Samuelsbok 1:1",
			"2 Samuel 1:1",
			"2 Sam 1:1",
			"2. Samuelsbok 1:1",
			"2. Samuel 1:1",
			"2. Sam 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (nor)", () => {
		assert.equal(p.parse("Første Kongebok 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Første Kong 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Første. Kongebok 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Første. Kong 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kongebok 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kong 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kongebok 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kong 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (nor)", () => {
		const samples = [
			"Første Kongebok 1:1",
			"Første Kong 1:1",
			"Første. Kongebok 1:1",
			"Første. Kong 1:1",
			"1 Kongebok 1:1",
			"1 Kong 1:1",
			"1. Kongebok 1:1",
			"1. Kong 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (nor)", () => {
		assert.equal(p.parse("Andre Kongebok 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Andre Kong 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Andre. Kongebok 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Andre. Kong 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kongebok 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kong 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kongebok 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kong 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (nor)", () => {
		const samples = [
			"Andre Kongebok 1:1",
			"Andre Kong 1:1",
			"Andre. Kongebok 1:1",
			"Andre. Kong 1:1",
			"2 Kongebok 1:1",
			"2 Kong 1:1",
			"2. Kongebok 1:1",
			"2. Kong 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (nor)", () => {
		assert.equal(p.parse("Første Krønikebok 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Første Krøn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Første Krø 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Første. Krønikebok 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Første. Krøn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Første. Krø 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Krønikebok 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Krøn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Krø 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Krønikebok 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Krøn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Krø 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (nor)", () => {
		const samples = [
			"Første Krønikebok 1:1",
			"Første Krøn 1:1",
			"Første Krø 1:1",
			"Første. Krønikebok 1:1",
			"Første. Krøn 1:1",
			"Første. Krø 1:1",
			"1 Krønikebok 1:1",
			"1 Krøn 1:1",
			"1 Krø 1:1",
			"1. Krønikebok 1:1",
			"1. Krøn 1:1",
			"1. Krø 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (nor)", () => {
		assert.equal(p.parse("Andre Krønikebok 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Andre Krøn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Andre Krø 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Andre. Krønikebok 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Andre. Krøn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Andre. Krø 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Krønikebok 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Krøn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Krø 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Krønikebok 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Krøn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Krø 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (nor)", () => {
		const samples = [
			"Andre Krønikebok 1:1",
			"Andre Krøn 1:1",
			"Andre Krø 1:1",
			"Andre. Krønikebok 1:1",
			"Andre. Krøn 1:1",
			"Andre. Krø 1:1",
			"2 Krønikebok 1:1",
			"2 Krøn 1:1",
			"2 Krø 1:1",
			"2. Krønikebok 1:1",
			"2. Krøn 1:1",
			"2. Krø 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (nor)", () => {
		assert.equal(p.parse("Nehemjas bok 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemias 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemja 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (nor)", () => {
		const samples = [
			"Nehemjas bok 1:1",
			"Nehemias 1:1",
			"Nehemja 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (nor)", () => {
		assert.equal(p.parse("Den greske Ester-boken 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Den greske Ester-boka 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GrEst 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (nor)", () => {
		const samples = [
			"Den greske Ester-boken 1:1",
			"Den greske Ester-boka 1:1",
			"GkEsth 1:1",
			"GrEst 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (nor)", () => {
		assert.equal(p.parse("Esters bok 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esters 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (nor)", () => {
		const samples = [
			"Esters bok 1:1",
			"Esters 1:1",
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (nor)", () => {
		assert.equal(p.parse("Jobs bok 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jobs 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (nor)", () => {
		const samples = [
			"Jobs bok 1:1",
			"Jobs 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (nor)", () => {
		assert.equal(p.parse("Salmenes bok 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmenes 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmene 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salme 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sal 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (nor)", () => {
		const samples = [
			"Salmenes bok 1:1",
			"Salmenes 1:1",
			"Salmene 1:1",
			"Salme 1:1",
			"Sal 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (nor)", () => {
		assert.equal(p.parse("Asarjas bønn 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (nor)", () => {
		const samples = [
			"Asarjas bønn 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (nor)", () => {
		assert.equal(p.parse("Salomos Ordsprog 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Salomos Ordspråk 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ordspråkene 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ordsp 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (nor)", () => {
		const samples = [
			"Salomos Ordsprog 1:1",
			"Salomos Ordspråk 1:1",
			"Ordspråkene 1:1",
			"Ordsp 1:1",
			"Prov 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (nor)", () => {
		assert.equal(p.parse("Forkynnerens bok 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Predikantens bok 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Forkynneren 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Predikerens 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Predikeren 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Fork 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (nor)", () => {
		const samples = [
			"Forkynnerens bok 1:1",
			"Predikantens bok 1:1",
			"Forkynneren 1:1",
			"Predikerens 1:1",
			"Predikeren 1:1",
			"Eccl 1:1",
			"Fork 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (nor)", () => {
		assert.equal(p.parse("De tre mennenes sang føyer 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("De tre menns sang 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (nor)", () => {
		const samples = [
			"De tre mennenes sang føyer 1:1",
			"De tre menns sang 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (nor)", () => {
		assert.equal(p.parse("Salomos Høisang 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Salomos høysang 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Høysangen 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Høys 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (nor)", () => {
		const samples = [
			"Salomos Høisang 1:1",
			"Salomos høysang 1:1",
			"Høysangen 1:1",
			"Høys 1:1",
			"Song 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (nor)", () => {
		assert.equal(p.parse("Jeremias bok 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremias 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (nor)", () => {
		const samples = [
			"Jeremias bok 1:1",
			"Jeremias 1:1",
			"Jeremia 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (nor)", () => {
		assert.equal(p.parse("Esekiels bok 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Esekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Esek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (nor)", () => {
		const samples = [
			"Esekiels bok 1:1",
			"Esekiel 1:1",
			"Esek 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (nor)", () => {
		assert.equal(p.parse("Daniels bok 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (nor)", () => {
		const samples = [
			"Daniels bok 1:1",
			"Daniel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (nor)", () => {
		assert.equal(p.parse("Hoseas bok 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoseas 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (nor)", () => {
		const samples = [
			"Hoseas bok 1:1",
			"Hoseas 1:1",
			"Hosea 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (nor)", () => {
		assert.equal(p.parse("Joels bok 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (nor)", () => {
		const samples = [
			"Joels bok 1:1",
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (nor)", () => {
		assert.equal(p.parse("Amos' bok 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (nor)", () => {
		const samples = [
			"Amos' bok 1:1",
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (nor)", () => {
		assert.equal(p.parse("Obadjas bok 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadias 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadja 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (nor)", () => {
		const samples = [
			"Obadjas bok 1:1",
			"Obadias 1:1",
			"Obadja 1:1",
			"Obad 1:1",
			"Ob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (nor)", () => {
		assert.equal(p.parse("Jonas bok 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (nor)", () => {
		const samples = [
			"Jonas bok 1:1",
			"Jonah 1:1",
			"Jonas 1:1",
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (nor)", () => {
		assert.equal(p.parse("Mikas bok 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (nor)", () => {
		const samples = [
			"Mikas bok 1:1",
			"Mika 1:1",
			"Mic 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (nor)", () => {
		assert.equal(p.parse("Nahums bok 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (nor)", () => {
		const samples = [
			"Nahums bok 1:1",
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (nor)", () => {
		assert.equal(p.parse("Habakkuks bok 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakkuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (nor)", () => {
		const samples = [
			"Habakkuks bok 1:1",
			"Habakkuk 1:1",
			"Habakuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (nor)", () => {
		assert.equal(p.parse("Sefanjas bok 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefanias 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefanja 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (nor)", () => {
		const samples = [
			"Sefanjas bok 1:1",
			"Sefanias 1:1",
			"Sefanja 1:1",
			"Zeph 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (nor)", () => {
		assert.equal(p.parse("Haggais bok 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (nor)", () => {
		const samples = [
			"Haggais bok 1:1",
			"Haggai 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (nor)", () => {
		assert.equal(p.parse("Sakarjaboken 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sakarjas bok 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sakarias 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sakarja 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (nor)", () => {
		const samples = [
			"Sakarjaboken 1:1",
			"Sakarjas bok 1:1",
			"Sakarias 1:1",
			"Sakarja 1:1",
			"Zech 1:1",
			"Sak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (nor)", () => {
		assert.equal(p.parse("Malakis bok 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakias 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (nor)", () => {
		const samples = [
			"Malakis bok 1:1",
			"Malakias 1:1",
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nor)", () => {
		assert.equal(p.parse("Evangeliet etter Matteus 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matteusevangeliet 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matteus 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nor)", () => {
		const samples = [
			"Evangeliet etter Matteus 1:1",
			"Matteusevangeliet 1:1",
			"Matteus 1:1",
			"Matt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nor)", () => {
		assert.equal(p.parse("Evangeliet etter Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markusevangeliet 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nor)", () => {
		const samples = [
			"Evangeliet etter Markus 1:1",
			"Markusevangeliet 1:1",
			"Markus 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nor)", () => {
		assert.equal(p.parse("Evangeliet etter Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukasevangeliet 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nor)", () => {
		const samples = [
			"Evangeliet etter Lukas 1:1",
			"Lukasevangeliet 1:1",
			"Lukas 1:1",
			"Luke 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nor)", () => {
		assert.equal(p.parse("Johannes’ første brev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Første Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Første Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Første. Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Første. Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nor)", () => {
		const samples = [
			"Johannes’ første brev 1:1",
			"1 Johannes 1:1",
			"1John 1:1",
			"1 Joh 1:1",
			"Første Johannes 1:1",
			"Første Joh 1:1",
			"Første. Johannes 1:1",
			"Første. Joh 1:1",
			"1. Johannes 1:1",
			"1. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nor)", () => {
		assert.equal(p.parse("Johannes’ andre brev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Andre Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Andre Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Andre. Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Andre. Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nor)", () => {
		const samples = [
			"Johannes’ andre brev 1:1",
			"2 Johannes 1:1",
			"2John 1:1",
			"2 Joh 1:1",
			"Andre Johannes 1:1",
			"Andre Joh 1:1",
			"Andre. Johannes 1:1",
			"Andre. Joh 1:1",
			"2. Johannes 1:1",
			"2. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nor)", () => {
		assert.equal(p.parse("Johannes’ tredje brev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tredje Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tredje Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tredje. Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tredje. Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nor)", () => {
		const samples = [
			"Johannes’ tredje brev 1:1",
			"3 Johannes 1:1",
			"3John 1:1",
			"3 Joh 1:1",
			"Tredje Johannes 1:1",
			"Tredje Joh 1:1",
			"Tredje. Johannes 1:1",
			"Tredje. Joh 1:1",
			"3. Johannes 1:1",
			"3. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nor)", () => {
		assert.equal(p.parse("Johannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Evangeliet etter Johannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johannesevangeliet 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nor)", () => {
		const samples = [
			"Johannes 1:1",
			"Joh 1:1",
			"Evangeliet etter Johannes 1:1",
			"Johannesevangeliet 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nor)", () => {
		assert.equal(p.parse("Apostlenes gjerninger 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apostlenes-gjerninge 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apostelgjerningene 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acta 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apg 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ac 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nor)", () => {
		const samples = [
			"Apostlenes gjerninger 1:1",
			"Apostlenes-gjerninge 1:1",
			"Apostelgjerningene 1:1",
			"Acta 1:1",
			"Acts 1:1",
			"Apg 1:1",
			"Ac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nor)", () => {
		assert.equal(p.parse("Paulus’ brev til romerne 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romerbrevet 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romerne 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nor)", () => {
		const samples = [
			"Paulus’ brev til romerne 1:1",
			"Romerbrevet 1:1",
			"Romerne 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nor)", () => {
		assert.equal(p.parse("Første korinterbrev 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første Korintierne 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første Korinter 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første. korinterbrev 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første. Korintierne 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første. Korinter 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 korinterbrev 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintierne 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinter 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. korinterbrev 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintierne 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinter 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Paulus’ første brev til korinterne 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nor)", () => {
		const samples = [
			"Første korinterbrev 1:1",
			"Første Korintierne 1:1",
			"Første Korinter 1:1",
			"Første Kor 1:1",
			"Første. korinterbrev 1:1",
			"Første. Korintierne 1:1",
			"Første. Korinter 1:1",
			"Første. Kor 1:1",
			"1 korinterbrev 1:1",
			"1 Korintierne 1:1",
			"1 Korinter 1:1",
			"1 Kor 1:1",
			"1. korinterbrev 1:1",
			"1. Korintierne 1:1",
			"1. Korinter 1:1",
			"1. Kor 1:1",
			"Paulus’ første brev til korinterne 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nor)", () => {
		assert.equal(p.parse("Andre korinterbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andre Korintierne 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andre Korinter 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andre Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andre. korinterbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andre. Korintierne 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andre. Korinter 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andre. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 korinterbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintierne 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinter 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. korinterbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintierne 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinter 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Paulus’ andre brev til korinterne 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nor)", () => {
		const samples = [
			"Andre korinterbrev 1:1",
			"Andre Korintierne 1:1",
			"Andre Korinter 1:1",
			"Andre Kor 1:1",
			"Andre. korinterbrev 1:1",
			"Andre. Korintierne 1:1",
			"Andre. Korinter 1:1",
			"Andre. Kor 1:1",
			"2 korinterbrev 1:1",
			"2 Korintierne 1:1",
			"2 Korinter 1:1",
			"2 Kor 1:1",
			"2. korinterbrev 1:1",
			"2. Korintierne 1:1",
			"2. Korinter 1:1",
			"2. Kor 1:1",
			"Paulus’ andre brev til korinterne 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nor)", () => {
		assert.equal(p.parse("Paulus’ brev til galaterne 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaterbrevet 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaterne 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nor)", () => {
		const samples = [
			"Paulus’ brev til galaterne 1:1",
			"Galaterbrevet 1:1",
			"Galaterne 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nor)", () => {
		assert.equal(p.parse("Paulus’ brev til efeserne 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeserbrevet 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeserne 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nor)", () => {
		const samples = [
			"Paulus’ brev til efeserne 1:1",
			"Efeserbrevet 1:1",
			"Efeserne 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nor)", () => {
		assert.equal(p.parse("Paulus’ brev til filipperne 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipperbrevet 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filippenserne 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipperne 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nor)", () => {
		const samples = [
			"Paulus’ brev til filipperne 1:1",
			"Filipperbrevet 1:1",
			"Filippenserne 1:1",
			"Filipperne 1:1",
			"Phil 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nor)", () => {
		assert.equal(p.parse("Paulus’ brev til kolosserne 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosserbrevet 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolossenserne 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosserne 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nor)", () => {
		const samples = [
			"Paulus’ brev til kolosserne 1:1",
			"Kolosserbrevet 1:1",
			"Kolossenserne 1:1",
			"Kolosserne 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nor)", () => {
		assert.equal(p.parse("Første tessalonikerbrev 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Første Tessalonikerne 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Første Tessaloniker 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Første Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Første. tessalonikerbrev 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Første. Tessalonikerne 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Første. Tessaloniker 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Første. Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 tessalonikerbrev 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tessalonikerne 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tessaloniker 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. tessalonikerbrev 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalonikerne 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessaloniker 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Paulus’ første brev til tessalonikerne 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nor)", () => {
		const samples = [
			"Første tessalonikerbrev 1:1",
			"Første Tessalonikerne 1:1",
			"Første Tessaloniker 1:1",
			"Første Tess 1:1",
			"Første. tessalonikerbrev 1:1",
			"Første. Tessalonikerne 1:1",
			"Første. Tessaloniker 1:1",
			"Første. Tess 1:1",
			"1 tessalonikerbrev 1:1",
			"1 Tessalonikerne 1:1",
			"1 Tessaloniker 1:1",
			"1 Tess 1:1",
			"1. tessalonikerbrev 1:1",
			"1. Tessalonikerne 1:1",
			"1. Tessaloniker 1:1",
			"1. Tess 1:1",
			"Paulus’ første brev til tessalonikerne 1:1",
			"1Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nor)", () => {
		assert.equal(p.parse("Andre tessalonikerbrev 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Andre Tessalonikerne 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Andre Tessaloniker 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Andre Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Andre. tessalonikerbrev 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Andre. Tessalonikerne 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Andre. Tessaloniker 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Andre. Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 tessalonikerbrev 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessalonikerne 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessaloniker 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. tessalonikerbrev 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalonikerne 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessaloniker 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Paulus’ andre brev til tessalonikerne 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nor)", () => {
		const samples = [
			"Andre tessalonikerbrev 1:1",
			"Andre Tessalonikerne 1:1",
			"Andre Tessaloniker 1:1",
			"Andre Tess 1:1",
			"Andre. tessalonikerbrev 1:1",
			"Andre. Tessalonikerne 1:1",
			"Andre. Tessaloniker 1:1",
			"Andre. Tess 1:1",
			"2 tessalonikerbrev 1:1",
			"2 Tessalonikerne 1:1",
			"2 Tessaloniker 1:1",
			"2 Tess 1:1",
			"2. tessalonikerbrev 1:1",
			"2. Tessalonikerne 1:1",
			"2. Tessaloniker 1:1",
			"2. Tess 1:1",
			"Paulus’ andre brev til tessalonikerne 1:1",
			"2Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nor)", () => {
		assert.equal(p.parse("Første Timoteusbrev 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Første Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Første Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Første. Timoteusbrev 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Første. Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Første. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteusbrev 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteusbrev 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Paulus’ første brev til Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nor)", () => {
		const samples = [
			"Første Timoteusbrev 1:1",
			"Første Timoteus 1:1",
			"Første Tim 1:1",
			"Første. Timoteusbrev 1:1",
			"Første. Timoteus 1:1",
			"Første. Tim 1:1",
			"1 Timoteusbrev 1:1",
			"1 Timoteus 1:1",
			"1 Tim 1:1",
			"1. Timoteusbrev 1:1",
			"1. Timoteus 1:1",
			"1. Tim 1:1",
			"Paulus’ første brev til Timoteus 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nor)", () => {
		assert.equal(p.parse("Andre Timoteusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Andre Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Andre Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Andre. Timoteusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Andre. Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Andre. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Paulus’ andre brev til Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nor)", () => {
		const samples = [
			"Andre Timoteusbrev 1:1",
			"Andre Timoteus 1:1",
			"Andre Tim 1:1",
			"Andre. Timoteusbrev 1:1",
			"Andre. Timoteus 1:1",
			"Andre. Tim 1:1",
			"2 Timoteusbrev 1:1",
			"2 Timoteus 1:1",
			"2 Tim 1:1",
			"2. Timoteusbrev 1:1",
			"2. Timoteus 1:1",
			"2. Tim 1:1",
			"Paulus’ andre brev til Timoteus 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nor)", () => {
		assert.equal(p.parse("Paulus’ brev til Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Brevet til Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nor)", () => {
		const samples = [
			"Paulus’ brev til Titus 1:1",
			"Brevet til Titus 1:1",
			"Titus 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nor)", () => {
		assert.equal(p.parse("Paulus’ brev til Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Brevet til Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonbrevet 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nor)", () => {
		const samples = [
			"Paulus’ brev til Filemon 1:1",
			"Brevet til Filemon 1:1",
			"Filemonbrevet 1:1",
			"Filemon 1:1",
			"Filem 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nor)", () => {
		assert.equal(p.parse("Brevet til hebreerne 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebreerbrevet 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebreerne 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nor)", () => {
		const samples = [
			"Brevet til hebreerne 1:1",
			"Hebreerbrevet 1:1",
			"Hebreerne 1:1",
			"Hebr 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nor)", () => {
		assert.equal(p.parse("Jakobs brev 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakobs 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nor)", () => {
		const samples = [
			"Jakobs brev 1:1",
			"Jakobs 1:1",
			"Jakob 1:1",
			"Jak 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nor)", () => {
		assert.equal(p.parse("Første Petersbrev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Første Peters 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Første Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Første Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Første. Petersbrev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Første. Peters 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Første. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Første. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petersbrev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peters 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petersbrev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peters 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Peters første brev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nor)", () => {
		const samples = [
			"Første Petersbrev 1:1",
			"Første Peters 1:1",
			"Første Peter 1:1",
			"Første Pet 1:1",
			"Første. Petersbrev 1:1",
			"Første. Peters 1:1",
			"Første. Peter 1:1",
			"Første. Pet 1:1",
			"1 Petersbrev 1:1",
			"1 Peters 1:1",
			"1 Peter 1:1",
			"1 Pet 1:1",
			"1. Petersbrev 1:1",
			"1. Peters 1:1",
			"1. Peter 1:1",
			"1. Pet 1:1",
			"Peters første brev 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nor)", () => {
		assert.equal(p.parse("Andre Petersbrev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Andre Peters 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Andre Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Andre Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Andre. Petersbrev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Andre. Peters 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Andre. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Andre. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petersbrev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peters 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petersbrev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peters 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Peters andre brev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nor)", () => {
		const samples = [
			"Andre Petersbrev 1:1",
			"Andre Peters 1:1",
			"Andre Peter 1:1",
			"Andre Pet 1:1",
			"Andre. Petersbrev 1:1",
			"Andre. Peters 1:1",
			"Andre. Peter 1:1",
			"Andre. Pet 1:1",
			"2 Petersbrev 1:1",
			"2 Peters 1:1",
			"2 Peter 1:1",
			"2 Pet 1:1",
			"2. Petersbrev 1:1",
			"2. Peters 1:1",
			"2. Peter 1:1",
			"2. Pet 1:1",
			"Peters andre brev 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nor)", () => {
		assert.equal(p.parse("Judasbrevet 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judas’ brev 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nor)", () => {
		const samples = [
			"Judasbrevet 1:1",
			"Judas’ brev 1:1",
			"Judas 1:1",
			"Jude 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (nor)", () => {
		assert.equal(p.parse("Tobias' bok 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobits bok 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (nor)", () => {
		const samples = [
			"Tobias' bok 1:1",
			"Tobits bok 1:1",
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (nor)", () => {
		assert.equal(p.parse("Judits bok 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Judit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (nor)", () => {
		const samples = [
			"Judits bok 1:1",
			"Judit 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (nor)", () => {
		assert.equal(p.parse("Baruks bok 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruk 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (nor)", () => {
		const samples = [
			"Baruks bok 1:1",
			"Baruk 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (nor)", () => {
		assert.equal(p.parse("Fortellingen om Susanna 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susanna 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (nor)", () => {
		const samples = [
			"Fortellingen om Susanna 1:1",
			"Susanna 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (nor)", () => {
		assert.equal(p.parse("Første Makkabeerbok 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Første Makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Første. Makkabeerbok 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Første. Makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Makkabeerbok 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makkabeerbok 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (nor)", () => {
		const samples = [
			"Første Makkabeerbok 1:1",
			"Første Makk 1:1",
			"Første. Makkabeerbok 1:1",
			"Første. Makk 1:1",
			"1 Makkabeerbok 1:1",
			"1 Makk 1:1",
			"1. Makkabeerbok 1:1",
			"1. Makk 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (nor)", () => {
		assert.equal(p.parse("Andre Makkabeerbok 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Andre Makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Andre. Makkabeerbok 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Andre. Makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Makkabeerbok 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makkabeerbok 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (nor)", () => {
		const samples = [
			"Andre Makkabeerbok 1:1",
			"Andre Makk 1:1",
			"Andre. Makkabeerbok 1:1",
			"Andre. Makk 1:1",
			"2 Makkabeerbok 1:1",
			"2 Makk 1:1",
			"2. Makkabeerbok 1:1",
			"2. Makk 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (nor)", () => {
		assert.equal(p.parse("Tredje Makkabeerbok 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tredje Makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tredje. Makkabeerbok 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tredje. Makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Makkabeerbok 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Makkabeerbok 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (nor)", () => {
		const samples = [
			"Tredje Makkabeerbok 1:1",
			"Tredje Makk 1:1",
			"Tredje. Makkabeerbok 1:1",
			"Tredje. Makk 1:1",
			"3 Makkabeerbok 1:1",
			"3 Makk 1:1",
			"3. Makkabeerbok 1:1",
			"3. Makk 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (nor)", () => {
		assert.equal(p.parse("Fjerde Makkabeerbok 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Fjerde Makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Fjerde. Makkabeerbok 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Fjerde. Makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Makkabeerbok 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Makkabeerbok 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (nor)", () => {
		const samples = [
			"Fjerde Makkabeerbok 1:1",
			"Fjerde Makk 1:1",
			"Fjerde. Makkabeerbok 1:1",
			"Fjerde. Makk 1:1",
			"4 Makkabeerbok 1:1",
			"4 Makk 1:1",
			"4. Makkabeerbok 1:1",
			"4. Makk 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (nor)", () => {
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
describe("Parser helper should handle chapters (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (nor)", () => {
		assert.equal(p.parse("Titus 1:1, kapittelet 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapittelet 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapittel 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapittel 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapitler 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitler 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapitlene 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitlene 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapitel 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitel 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kap. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kap. 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (nor)", () => {
		assert.equal(p.parse("Exod 1:1 vers 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vers 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 v. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm v. 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 v 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm v 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (nor)", () => {
		assert.equal(p.parse("Exod 1:1 og 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 og 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 cf 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 cf 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 jf 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 jf 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (nor)", () => {
		assert.equal(p.parse("Ps 3 overskrift, 4:2, 5:overskrift").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (nor)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
		assert.equal(p.parse("Rev 3f, 4:2f").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (nor)", () => {
		assert.deepEqual(p.parse("Lev 1 (B1930)").osis_and_translations(), [["Lev.1","B1930"]]);
	});
});
describe("Parser helper should handle book ranges (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nor)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Johannes’ første brev - Johannes’ tredje brev").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Johannes’ første brev – Johannes’ tredje brev").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Johannes’ første brev — Johannes’ tredje brev").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (nor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (nor)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
