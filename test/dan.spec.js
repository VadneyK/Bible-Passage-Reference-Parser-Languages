import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dan.js";

describe("Localized book Gen (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (dan)", () => {
		assert.equal(p.parse("Første Mosebog 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Første Mos 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Første. Mosebog 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Første. Mos 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mosebog 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mos 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mosebog 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mos 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (dan)", () => {
		const samples = [
			"Første Mosebog 1:1",
			"Første Mos 1:1",
			"Første. Mosebog 1:1",
			"Første. Mos 1:1",
			"1 Mosebog 1:1",
			"1 Mos 1:1",
			"1. Mosebog 1:1",
			"1. Mos 1:1",
			"Genesis 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (dan)", () => {
		assert.equal(p.parse("Anden Mosebog 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Anden Mos 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Anden. Mosebog 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Anden. Mos 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mosebog 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mos 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mosebog 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mos 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (dan)", () => {
		const samples = [
			"Anden Mosebog 1:1",
			"Anden Mos 1:1",
			"Anden. Mosebog 1:1",
			"Anden. Mos 1:1",
			"2 Mosebog 1:1",
			"2 Mos 1:1",
			"2. Mosebog 1:1",
			"2. Mos 1:1",
			"Exodus 1:1",
			"Exod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (dan)", () => {
		assert.equal(p.parse("Tredje Mosebog 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tredje Mos 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tredje. Mosebog 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tredje. Mos 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mosebog 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mos 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mosebog 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mos 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leviticus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (dan)", () => {
		const samples = [
			"Tredje Mosebog 1:1",
			"Tredje Mos 1:1",
			"Tredje. Mosebog 1:1",
			"Tredje. Mos 1:1",
			"3 Mosebog 1:1",
			"3 Mos 1:1",
			"3. Mosebog 1:1",
			"3. Mos 1:1",
			"Leviticus 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (dan)", () => {
		assert.equal(p.parse("Fjerde Mosebog 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Fjerde Mos 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Fjerde. Mosebog 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Fjerde. Mos 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mosebog 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mos 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mosebog 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mos 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (dan)", () => {
		const samples = [
			"Fjerde Mosebog 1:1",
			"Fjerde Mos 1:1",
			"Fjerde. Mosebog 1:1",
			"Fjerde. Mos 1:1",
			"4 Mosebog 1:1",
			"4 Mos 1:1",
			"4. Mosebog 1:1",
			"4. Mos 1:1",
			"Numeri 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (dan)", () => {
		assert.equal(p.parse("Femte Mosebog 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Femte Mos 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Femte. Mosebog 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Femte. Mos 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mosebog 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mos 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mosebog 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mos 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronomium 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (dan)", () => {
		const samples = [
			"Femte Mosebog 1:1",
			"Femte Mos 1:1",
			"Femte. Mosebog 1:1",
			"Femte. Mos 1:1",
			"5 Mosebog 1:1",
			"5 Mos 1:1",
			"5. Mosebog 1:1",
			"5. Mos 1:1",
			"Deuteronomium 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (dan)", () => {
		assert.equal(p.parse("Bel og Dragen 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (dan)", () => {
		const samples = [
			"Bel og Dragen 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (dan)", () => {
		assert.equal(p.parse("Siraks Bog 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirak 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (dan)", () => {
		const samples = [
			"Siraks Bog 1:1",
			"Sirak 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (dan)", () => {
		assert.equal(p.parse("Visdommens Bog 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Visdommen 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (dan)", () => {
		const samples = [
			"Visdommens Bog 1:1",
			"Visdommen 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (dan)", () => {
		assert.equal(p.parse("Klagesangene 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Klages 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Klag 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (dan)", () => {
		const samples = [
			"Klagesangene 1:1",
			"Klages 1:1",
			"Klag 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (dan)", () => {
		assert.equal(p.parse("Jeremias' Brev 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Jeremias’ Brev 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (dan)", () => {
		const samples = [
			"Jeremias' Brev 1:1",
			"Jeremias’ Brev 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (dan)", () => {
		assert.equal(p.parse("Johannes' Åbenbaring 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Johannesapokalypsen 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Johs. Åbenbaring 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Åbenbaringsbogen 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Johs Åbenbaring 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Aabenbaringen 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Åbenbaringen 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apokalypsen 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Åb 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Johannesʼ Åbenbaring 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (dan)", () => {
		const samples = [
			"Johannes' Åbenbaring 1:1",
			"Johannesapokalypsen 1:1",
			"Johs. Åbenbaring 1:1",
			"Åbenbaringsbogen 1:1",
			"Johs Åbenbaring 1:1",
			"Aabenbaringen 1:1",
			"Åbenbaringen 1:1",
			"Apokalypsen 1:1",
			"Rev 1:1",
			"Åb 1:1",
			"Johannesʼ Åbenbaring 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (dan)", () => {
		assert.equal(p.parse("Manasses Bøn 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (dan)", () => {
		const samples = [
			"Manasses Bøn 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (dan)", () => {
		assert.equal(p.parse("Josvabogen 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josvas Bog 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josvabog 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (dan)", () => {
		const samples = [
			"Josvabogen 1:1",
			"Josvas Bog 1:1",
			"Josvabog 1:1",
			"Josua 1:1",
			"Josh 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (dan)", () => {
		assert.equal(p.parse("Dommerbogen 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Dommer 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Dom 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (dan)", () => {
		const samples = [
			"Dommerbogen 1:1",
			"Dommer 1:1",
			"Judg 1:1",
			"Dom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (dan)", () => {
		assert.equal(p.parse("Ruths Bog 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (dan)", () => {
		const samples = [
			"Ruths Bog 1:1",
			"Ruth 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (dan)", () => {
		assert.equal(p.parse("Første Esdrasbog 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Første. Esdrasbog 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esdrasbog 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esdrasbog 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Tredje Esdrasbog 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Tredje. Esdrasbog 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3 Esdrasbog 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3. Esdrasbog 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (dan)", () => {
		const samples = [
			"Første Esdrasbog 1:1",
			"Første. Esdrasbog 1:1",
			"1 Esdrasbog 1:1",
			"1. Esdrasbog 1:1",
			"Tredje Esdrasbog 1:1",
			"Tredje. Esdrasbog 1:1",
			"3 Esdrasbog 1:1",
			"3. Esdrasbog 1:1",
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (dan)", () => {
		assert.equal(p.parse("Fjerde Esdrasbog 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Fjerde. Esdrasbog 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4 Esdrasbog 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4. Esdrasbog 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Anden Esdrasbog 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Anden. Esdrasbog 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esdrasbog 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esdrasbog 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (dan)", () => {
		const samples = [
			"Fjerde Esdrasbog 1:1",
			"Fjerde. Esdrasbog 1:1",
			"4 Esdrasbog 1:1",
			"4. Esdrasbog 1:1",
			"Anden Esdrasbog 1:1",
			"Anden. Esdrasbog 1:1",
			"2 Esdrasbog 1:1",
			"2. Esdrasbog 1:1",
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (dan)", () => {
		assert.equal(p.parse("Esajas' Bog 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esajas 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jesaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Es 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esajasʼ Bog 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (dan)", () => {
		const samples = [
			"Esajas' Bog 1:1",
			"Esajas 1:1",
			"Jesaia 1:1",
			"Isa 1:1",
			"Es 1:1",
			"Esajasʼ Bog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (dan)", () => {
		assert.equal(p.parse("Første Kongerigernes Bog 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første. Kongerigernes Bog 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Kongerigernes Bog 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Kongerigernes Bog 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første Samuelsbog 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første. Samuelsbog 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Første. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuelsbog 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelsbog 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (dan)", () => {
		const samples = [
			"Første Kongerigernes Bog 1:1",
			"Første. Kongerigernes Bog 1:1",
			"1 Kongerigernes Bog 1:1",
			"1. Kongerigernes Bog 1:1",
			"Første Samuelsbog 1:1",
			"Første Samuel 1:1",
			"Første Sam 1:1",
			"Første. Samuelsbog 1:1",
			"Første. Samuel 1:1",
			"Første. Sam 1:1",
			"1 Samuelsbog 1:1",
			"1 Samuel 1:1",
			"1 Sam 1:1",
			"1. Samuelsbog 1:1",
			"1. Samuel 1:1",
			"1. Sam 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (dan)", () => {
		assert.equal(p.parse("Anden Kongerigernes Bog 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Anden. Kongerigernes Bog 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Kongerigernes Bog 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Kongerigernes Bog 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Anden Samuelsbog 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Anden Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Anden Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Anden. Samuelsbog 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Anden. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Anden. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuelsbog 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelsbog 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (dan)", () => {
		const samples = [
			"Anden Kongerigernes Bog 1:1",
			"Anden. Kongerigernes Bog 1:1",
			"2 Kongerigernes Bog 1:1",
			"2. Kongerigernes Bog 1:1",
			"Anden Samuelsbog 1:1",
			"Anden Samuel 1:1",
			"Anden Sam 1:1",
			"Anden. Samuelsbog 1:1",
			"Anden. Samuel 1:1",
			"Anden. Sam 1:1",
			"2 Samuelsbog 1:1",
			"2 Samuel 1:1",
			"2 Sam 1:1",
			"2. Samuelsbog 1:1",
			"2. Samuel 1:1",
			"2. Sam 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (dan)", () => {
		assert.equal(p.parse("Tredje Kongerigernes Bog 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Tredje. Kongerigernes Bog 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Kongerigernes Bog 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Kongerigernes Bog 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Første Kongebog 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Første Kong 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Første. Kongebog 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Første. Kong 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kongebog 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kong 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kongebog 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kong 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (dan)", () => {
		const samples = [
			"Tredje Kongerigernes Bog 1:1",
			"Tredje. Kongerigernes Bog 1:1",
			"3 Kongerigernes Bog 1:1",
			"3. Kongerigernes Bog 1:1",
			"Første Kongebog 1:1",
			"Første Kong 1:1",
			"Første. Kongebog 1:1",
			"Første. Kong 1:1",
			"1 Kongebog 1:1",
			"1 Kong 1:1",
			"1. Kongebog 1:1",
			"1. Kong 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (dan)", () => {
		assert.equal(p.parse("Fjerde Kongerigernes Bog 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Fjerde. Kongerigernes Bog 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Kongerigernes Bog 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Kongerigernes Bog 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Anden Kongebog 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Anden Kong 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Anden. Kongebog 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Anden. Kong 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kongebog 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kong 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kongebog 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kong 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (dan)", () => {
		const samples = [
			"Fjerde Kongerigernes Bog 1:1",
			"Fjerde. Kongerigernes Bog 1:1",
			"4 Kongerigernes Bog 1:1",
			"4. Kongerigernes Bog 1:1",
			"Anden Kongebog 1:1",
			"Anden Kong 1:1",
			"Anden. Kongebog 1:1",
			"Anden. Kong 1:1",
			"2 Kongebog 1:1",
			"2 Kong 1:1",
			"2. Kongebog 1:1",
			"2. Kong 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (dan)", () => {
		assert.equal(p.parse("Første Krønikebog 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Første Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Første Krøn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Første. Krønikebog 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Første. Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Første. Krøn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Krønikebog 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Krøn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Krønikebog 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Krøn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (dan)", () => {
		const samples = [
			"Første Krønikebog 1:1",
			"Første Kron 1:1",
			"Første Krøn 1:1",
			"Første. Krønikebog 1:1",
			"Første. Kron 1:1",
			"Første. Krøn 1:1",
			"1 Krønikebog 1:1",
			"1 Kron 1:1",
			"1 Krøn 1:1",
			"1. Krønikebog 1:1",
			"1. Kron 1:1",
			"1. Krøn 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (dan)", () => {
		assert.equal(p.parse("Anden Krønikebog 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Anden Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Anden Krøn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Anden. Krønikebog 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Anden. Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Anden. Krøn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Krønikebog 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Krøn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Krønikebog 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Krøn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (dan)", () => {
		const samples = [
			"Anden Krønikebog 1:1",
			"Anden Kron 1:1",
			"Anden Krøn 1:1",
			"Anden. Krønikebog 1:1",
			"Anden. Kron 1:1",
			"Anden. Krøn 1:1",
			"2 Krønikebog 1:1",
			"2 Kron 1:1",
			"2 Krøn 1:1",
			"2. Krønikebog 1:1",
			"2. Kron 1:1",
			"2. Krøn 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (dan)", () => {
		assert.equal(p.parse("Ezras Bog 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (dan)", () => {
		const samples = [
			"Ezras Bog 1:1",
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (dan)", () => {
		assert.equal(p.parse("Nehemias’ Bog 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemias 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemiasʼ Bog 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemias' Bog 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (dan)", () => {
		const samples = [
			"Nehemias’ Bog 1:1",
			"Nehemias 1:1",
			"Neh 1:1",
			"Nehemiasʼ Bog 1:1",
			"Nehemias' Bog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (dan)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (dan)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (dan)", () => {
		assert.equal(p.parse("Esters Bog 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (dan)", () => {
		const samples = [
			"Esters Bog 1:1",
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (dan)", () => {
		assert.equal(p.parse("Jobs Bog 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Hiob 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (dan)", () => {
		const samples = [
			"Jobs Bog 1:1",
			"Hiob 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (dan)", () => {
		assert.equal(p.parse("Salmernes Bog 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmerne 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salme 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sl 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (dan)", () => {
		const samples = [
			"Salmernes Bog 1:1",
			"Salmerne 1:1",
			"Salme 1:1",
			"Ps 1:1",
			"Sl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (dan)", () => {
		assert.equal(p.parse("Azarjas bøn 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Azarjas Bøn 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (dan)", () => {
		const samples = [
			"Azarjas bøn 1:1",
			"Azarjas Bøn 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (dan)", () => {
		assert.equal(p.parse("Ordsprogenes Bog 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ordsprogene 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ordsp 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (dan)", () => {
		const samples = [
			"Ordsprogenes Bog 1:1",
			"Ordsprogene 1:1",
			"Ordsp 1:1",
			"Prov 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (dan)", () => {
		assert.equal(p.parse("Prædikerens Bog 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Prædikeren 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Prad 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Præd 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (dan)", () => {
		const samples = [
			"Prædikerens Bog 1:1",
			"Prædikeren 1:1",
			"Eccl 1:1",
			"Prad 1:1",
			"Præd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (dan)", () => {
		assert.equal(p.parse("De tre mænds lovsang 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("De Tre Mænds Lovsang 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (dan)", () => {
		const samples = [
			"De tre mænds lovsang 1:1",
			"De Tre Mænds Lovsang 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (dan)", () => {
		assert.equal(p.parse("Salomons Højsang 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Højsangen 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hojs 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Højs 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (dan)", () => {
		const samples = [
			"Salomons Højsang 1:1",
			"Højsangen 1:1",
			"Hojs 1:1",
			"Højs 1:1",
			"Song 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (dan)", () => {
		assert.equal(p.parse("Jeremias' Bog 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremias 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremiasʼ Bog 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (dan)", () => {
		const samples = [
			"Jeremias' Bog 1:1",
			"Jeremias 1:1",
			"Jer 1:1",
			"Jeremiasʼ Bog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (dan)", () => {
		assert.equal(p.parse("Ezekiels’ Bog 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekiels Bog 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hezechiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (dan)", () => {
		const samples = [
			"Ezekiels’ Bog 1:1",
			"Ezekiels Bog 1:1",
			"Hezechiel 1:1",
			"Ezekiel 1:1",
			"Ezek 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (dan)", () => {
		assert.equal(p.parse("Daniels Bog 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (dan)", () => {
		const samples = [
			"Daniels Bog 1:1",
			"Daniel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (dan)", () => {
		assert.equal(p.parse("Hoseas’ Bog 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoseas 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoseasʼ Bog 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoseas' Bog 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (dan)", () => {
		const samples = [
			"Hoseas’ Bog 1:1",
			"Hoseas 1:1",
			"Hos 1:1",
			"Hoseasʼ Bog 1:1",
			"Hoseas' Bog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (dan)", () => {
		assert.equal(p.parse("Joels Bog 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (dan)", () => {
		const samples = [
			"Joels Bog 1:1",
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (dan)", () => {
		assert.equal(p.parse("Amos' Bog 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amosʼ Bog 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (dan)", () => {
		const samples = [
			"Amos' Bog 1:1",
			"Amos 1:1",
			"Am 1:1",
			"Amosʼ Bog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (dan)", () => {
		assert.equal(p.parse("Obadias' Bog 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadias 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadiasʼ Bog 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (dan)", () => {
		const samples = [
			"Obadias' Bog 1:1",
			"Obadias 1:1",
			"Obad 1:1",
			"Obadiasʼ Bog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (dan)", () => {
		assert.equal(p.parse("Jonas' Bog 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonasʼ Bog 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (dan)", () => {
		const samples = [
			"Jonas' Bog 1:1",
			"Jonah 1:1",
			"Jonas 1:1",
			"Jon 1:1",
			"Jonasʼ Bog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (dan)", () => {
		assert.equal(p.parse("Mikas Bog 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mikas 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (dan)", () => {
		const samples = [
			"Mikas Bog 1:1",
			"Mikas 1:1",
			"Mika 1:1",
			"Mic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (dan)", () => {
		assert.equal(p.parse("Nahums Bog 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (dan)", () => {
		const samples = [
			"Nahums Bog 1:1",
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (dan)", () => {
		assert.equal(p.parse("Habakkuks Bog 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakkuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (dan)", () => {
		const samples = [
			"Habakkuks Bog 1:1",
			"Habakkuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (dan)", () => {
		assert.equal(p.parse("Sefanias' Bog 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefanias’ Bog 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefanias 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefaniasʼ Bog 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (dan)", () => {
		const samples = [
			"Sefanias' Bog 1:1",
			"Zefanias’ Bog 1:1",
			"Zefanias 1:1",
			"Zeph 1:1",
			"Sef 1:1",
			"Zef 1:1",
			"Zefaniasʼ Bog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (dan)", () => {
		assert.equal(p.parse("Haggajs Bog 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haggaj 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagg 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (dan)", () => {
		const samples = [
			"Haggajs Bog 1:1",
			"Haggaj 1:1",
			"Hagg 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (dan)", () => {
		assert.equal(p.parse("Zakarias' Bog 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakarias 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakariasʼ Bog 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (dan)", () => {
		const samples = [
			"Zakarias' Bog 1:1",
			"Zakarias 1:1",
			"Zech 1:1",
			"Zak 1:1",
			"Zakariasʼ Bog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (dan)", () => {
		assert.equal(p.parse("Malakias’ Bog 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakias 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakiasʼ Bog 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakias' Bog 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (dan)", () => {
		const samples = [
			"Malakias’ Bog 1:1",
			"Malakias 1:1",
			"Mal 1:1",
			"Malakiasʼ Bog 1:1",
			"Malakias' Bog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (dan)", () => {
		assert.equal(p.parse("Matthæusevangeliet 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mattæusevangeliet 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matthæus 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (dan)", () => {
		const samples = [
			"Matthæusevangeliet 1:1",
			"Mattæusevangeliet 1:1",
			"Matthæus 1:1",
			"Matt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dan)", () => {
		assert.equal(p.parse("Markusevangeliet 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dan)", () => {
		const samples = [
			"Markusevangeliet 1:1",
			"Markus 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dan)", () => {
		assert.equal(p.parse("Lukasevangeliet 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dan)", () => {
		const samples = [
			"Lukasevangeliet 1:1",
			"Lukas 1:1",
			"Luke 1:1",
			"Luk 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (dan)", () => {
		assert.equal(p.parse("Første Johannes' Brev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Første Johannesbrev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Første. Johannes' Brev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Første. Johannesbrev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johannes' Brev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johannesbrev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johannes' Brev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johannesbrev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Johannes' Første Brev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Johannes' 1 Brev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Johannes' 1. Brev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Første Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Første Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Første. Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Første. Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johannesʼ Brev 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (dan)", () => {
		const samples = [
			"Første Johannes' Brev 1:1",
			"Første Johannesbrev 1:1",
			"Første. Johannes' Brev 1:1",
			"Første. Johannesbrev 1:1",
			"1 Johannes' Brev 1:1",
			"1 Johannesbrev 1:1",
			"1. Johannes' Brev 1:1",
			"1. Johannesbrev 1:1",
			"Johannes' Første Brev 1:1",
			"Johannes' 1 Brev 1:1",
			"Johannes' 1. Brev 1:1",
			"1 Johannes 1:1",
			"1John 1:1",
			"1 Joh 1:1",
			"Første Johannes 1:1",
			"Første Joh 1:1",
			"Første. Johannes 1:1",
			"Første. Joh 1:1",
			"1. Johannes 1:1",
			"1. Joh 1:1",
			"1. Johannesʼ Brev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (dan)", () => {
		assert.equal(p.parse("Anden Johannes' Brev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Anden Johannesbrev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Anden. Johannes' Brev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Anden. Johannesbrev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johannes' Brev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johannesbrev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johannes' Brev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johannesbrev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Johannes' Andet Brev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Johannes' 2 Brev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Johannes' 2. Brev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Andet Johannesbrev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Anden Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Anden Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Anden. Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Anden. Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johannesʼ Brev 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (dan)", () => {
		const samples = [
			"Anden Johannes' Brev 1:1",
			"Anden Johannesbrev 1:1",
			"Anden. Johannes' Brev 1:1",
			"Anden. Johannesbrev 1:1",
			"2 Johannes' Brev 1:1",
			"2 Johannesbrev 1:1",
			"2. Johannes' Brev 1:1",
			"2. Johannesbrev 1:1",
			"Johannes' Andet Brev 1:1",
			"Johannes' 2 Brev 1:1",
			"Johannes' 2. Brev 1:1",
			"Andet Johannesbrev 1:1",
			"2 Johannes 1:1",
			"2John 1:1",
			"2 Joh 1:1",
			"Anden Johannes 1:1",
			"Anden Joh 1:1",
			"Anden. Johannes 1:1",
			"Anden. Joh 1:1",
			"2. Johannes 1:1",
			"2. Joh 1:1",
			"2. Johannesʼ Brev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (dan)", () => {
		assert.equal(p.parse("Tredje Johannes' Brev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tredje Johannesbrev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tredje. Johannes' Brev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tredje. Johannesbrev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johannes' Brev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johannesbrev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johannes' Brev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johannesbrev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Johannes' Tredje Brev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Johannes' 3 Brev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Johannes' 3. Brev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tredje Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tredje Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tredje. Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tredje. Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johannesʼ Brev 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (dan)", () => {
		const samples = [
			"Tredje Johannes' Brev 1:1",
			"Tredje Johannesbrev 1:1",
			"Tredje. Johannes' Brev 1:1",
			"Tredje. Johannesbrev 1:1",
			"3 Johannes' Brev 1:1",
			"3 Johannesbrev 1:1",
			"3. Johannes' Brev 1:1",
			"3. Johannesbrev 1:1",
			"Johannes' Tredje Brev 1:1",
			"Johannes' 3 Brev 1:1",
			"Johannes' 3. Brev 1:1",
			"3 Johannes 1:1",
			"3John 1:1",
			"3 Joh 1:1",
			"Tredje Johannes 1:1",
			"Tredje Joh 1:1",
			"Tredje. Johannes 1:1",
			"Tredje. Joh 1:1",
			"3. Johannes 1:1",
			"3. Joh 1:1",
			"3. Johannesʼ Brev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (dan)", () => {
		assert.equal(p.parse("Johannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johannesevangeliet 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (dan)", () => {
		const samples = [
			"Johannes 1:1",
			"Joh 1:1",
			"Johannesevangeliet 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dan)", () => {
		assert.equal(p.parse("Apostlenes Gerninger 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gerninger 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ap.G 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ApG 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apg 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dan)", () => {
		const samples = [
			"Apostlenes Gerninger 1:1",
			"Gerninger 1:1",
			"Acts 1:1",
			"Ap.G 1:1",
			"ApG 1:1",
			"Apg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (dan)", () => {
		assert.equal(p.parse("Paulus' Brev til Romerne 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romerbrevet 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romerne 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (dan)", () => {
		const samples = [
			"Paulus' Brev til Romerne 1:1",
			"Romerbrevet 1:1",
			"Romerne 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (dan)", () => {
		assert.equal(p.parse("Første Korintherbrev 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første Korinterbrev 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første Korinterne 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første. Korintherbrev 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første. Korinterbrev 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første. Korinterne 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Første. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintherbrev 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinterbrev 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinterne 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintherbrev 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinterbrev 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinterne 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Paulus' Første Brev til Korintherne 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Paulus' 1 Brev til Korintherne 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Paulus' 1. Brev til Korintherne 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (dan)", () => {
		const samples = [
			"Første Korintherbrev 1:1",
			"Første Korinterbrev 1:1",
			"Første Korinterne 1:1",
			"Første Kor 1:1",
			"Første. Korintherbrev 1:1",
			"Første. Korinterbrev 1:1",
			"Første. Korinterne 1:1",
			"Første. Kor 1:1",
			"1 Korintherbrev 1:1",
			"1 Korinterbrev 1:1",
			"1 Korinterne 1:1",
			"1 Kor 1:1",
			"1. Korintherbrev 1:1",
			"1. Korinterbrev 1:1",
			"1. Korinterne 1:1",
			"1. Kor 1:1",
			"Paulus' Første Brev til Korintherne 1:1",
			"Paulus' 1 Brev til Korintherne 1:1",
			"Paulus' 1. Brev til Korintherne 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (dan)", () => {
		assert.equal(p.parse("Anden Korintherbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Anden Korinterbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Anden Korinterne 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Anden Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Anden. Korintherbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Anden. Korinterbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Anden. Korinterne 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Anden. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintherbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinterbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinterne 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintherbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinterbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinterne 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Paulus' Andet Brev til Korintherne 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Paulus' 2 Brev til Korintherne 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Paulus' 2. Brev til Korintherne 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andet Korintherbrev 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (dan)", () => {
		const samples = [
			"Anden Korintherbrev 1:1",
			"Anden Korinterbrev 1:1",
			"Anden Korinterne 1:1",
			"Anden Kor 1:1",
			"Anden. Korintherbrev 1:1",
			"Anden. Korinterbrev 1:1",
			"Anden. Korinterne 1:1",
			"Anden. Kor 1:1",
			"2 Korintherbrev 1:1",
			"2 Korinterbrev 1:1",
			"2 Korinterne 1:1",
			"2 Kor 1:1",
			"2. Korintherbrev 1:1",
			"2. Korinterbrev 1:1",
			"2. Korinterne 1:1",
			"2. Kor 1:1",
			"Paulus' Andet Brev til Korintherne 1:1",
			"Paulus' 2 Brev til Korintherne 1:1",
			"Paulus' 2. Brev til Korintherne 1:1",
			"Andet Korintherbrev 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (dan)", () => {
		assert.equal(p.parse("Paulus' Brev til Galaterne 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Brevet til Galaterne 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaterbrevet 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaterne 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (dan)", () => {
		const samples = [
			"Paulus' Brev til Galaterne 1:1",
			"Brevet til Galaterne 1:1",
			"Galaterbrevet 1:1",
			"Galaterne 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (dan)", () => {
		assert.equal(p.parse("Paulus' Brev til Efeserne 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeserbrevet 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeserne 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (dan)", () => {
		const samples = [
			"Paulus' Brev til Efeserne 1:1",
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
describe("Localized book Phil (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (dan)", () => {
		assert.equal(p.parse("Paulus' Brev til Filipperne 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipperbrevet 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipperne 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (dan)", () => {
		const samples = [
			"Paulus' Brev til Filipperne 1:1",
			"Filipperbrevet 1:1",
			"Filipperne 1:1",
			"Phil 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (dan)", () => {
		assert.equal(p.parse("Paulus' Brev til Kolossenserne 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolossenserbrevet 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolossensern 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (dan)", () => {
		const samples = [
			"Paulus' Brev til Kolossenserne 1:1",
			"Kolossenserbrevet 1:1",
			"Kolossensern 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dan)", () => {
		assert.equal(p.parse("Første Thessalonikerbrev 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Første Tessalonikerne 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Første Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Første. Thessalonikerbrev 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Første. Tessalonikerne 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Første. Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessalonikerbrev 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tessalonikerne 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonikerbrev 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalonikerne 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Paulus' Første Brev til Thessalonikerne 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Paulus' 1 Brev til Thessalonikerne 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Paulus' 1. Brev til Thessalonikerne 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dan)", () => {
		const samples = [
			"Første Thessalonikerbrev 1:1",
			"Første Tessalonikerne 1:1",
			"Første Thess 1:1",
			"Første. Thessalonikerbrev 1:1",
			"Første. Tessalonikerne 1:1",
			"Første. Thess 1:1",
			"1 Thessalonikerbrev 1:1",
			"1 Tessalonikerne 1:1",
			"1 Thess 1:1",
			"1. Thessalonikerbrev 1:1",
			"1. Tessalonikerne 1:1",
			"1. Thess 1:1",
			"Paulus' Første Brev til Thessalonikerne 1:1",
			"Paulus' 1 Brev til Thessalonikerne 1:1",
			"Paulus' 1. Brev til Thessalonikerne 1:1",
			"1Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dan)", () => {
		assert.equal(p.parse("Anden Thessalonikerbrev 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Anden Tessalonikerne 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Anden Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Anden. Thessalonikerbrev 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Anden. Tessalonikerne 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Anden. Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessalonikerbrev 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessalonikerne 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonikerbrev 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalonikerne 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Paulus' Andet Brev til Thessalonikerne 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Paulus' 2 Brev til Thessalonikerne 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Paulus' 2. Brev til Thessalonikerne 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Andet Thessalonikerbrev 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dan)", () => {
		const samples = [
			"Anden Thessalonikerbrev 1:1",
			"Anden Tessalonikerne 1:1",
			"Anden Thess 1:1",
			"Anden. Thessalonikerbrev 1:1",
			"Anden. Tessalonikerne 1:1",
			"Anden. Thess 1:1",
			"2 Thessalonikerbrev 1:1",
			"2 Tessalonikerne 1:1",
			"2 Thess 1:1",
			"2. Thessalonikerbrev 1:1",
			"2. Tessalonikerne 1:1",
			"2. Thess 1:1",
			"Paulus' Andet Brev til Thessalonikerne 1:1",
			"Paulus' 2 Brev til Thessalonikerne 1:1",
			"Paulus' 2. Brev til Thessalonikerne 1:1",
			"Andet Thessalonikerbrev 1:1",
			"2Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dan)", () => {
		assert.equal(p.parse("Første Timotheusbrev 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Første Timoteusbrev 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Første Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Første Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Første. Timotheusbrev 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Første. Timoteusbrev 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Første. Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Første. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotheusbrev 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteusbrev 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotheusbrev 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteusbrev 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Paulus' Første Brev til Timotheus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Paulus' 1 Brev til Timotheus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Paulus' 1. Brev til Timotheus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dan)", () => {
		const samples = [
			"Første Timotheusbrev 1:1",
			"Første Timoteusbrev 1:1",
			"Første Timoteus 1:1",
			"Første Tim 1:1",
			"Første. Timotheusbrev 1:1",
			"Første. Timoteusbrev 1:1",
			"Første. Timoteus 1:1",
			"Første. Tim 1:1",
			"1 Timotheusbrev 1:1",
			"1 Timoteusbrev 1:1",
			"1 Timoteus 1:1",
			"1 Tim 1:1",
			"1. Timotheusbrev 1:1",
			"1. Timoteusbrev 1:1",
			"1. Timoteus 1:1",
			"1. Tim 1:1",
			"Paulus' Første Brev til Timotheus 1:1",
			"Paulus' 1 Brev til Timotheus 1:1",
			"Paulus' 1. Brev til Timotheus 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dan)", () => {
		assert.equal(p.parse("Anden Timotheusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Anden Timoteusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Anden Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Anden Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Anden. Timotheusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Anden. Timoteusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Anden. Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Anden. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotheusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotheusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Paulus' Andet Brev til Timotheus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Paulus' 2 Brev til Timotheus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Paulus' 2. Brev til Timotheus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Andet Timotheusbrev 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dan)", () => {
		const samples = [
			"Anden Timotheusbrev 1:1",
			"Anden Timoteusbrev 1:1",
			"Anden Timoteus 1:1",
			"Anden Tim 1:1",
			"Anden. Timotheusbrev 1:1",
			"Anden. Timoteusbrev 1:1",
			"Anden. Timoteus 1:1",
			"Anden. Tim 1:1",
			"2 Timotheusbrev 1:1",
			"2 Timoteusbrev 1:1",
			"2 Timoteus 1:1",
			"2 Tim 1:1",
			"2. Timotheusbrev 1:1",
			"2. Timoteusbrev 1:1",
			"2. Timoteus 1:1",
			"2. Tim 1:1",
			"Paulus' Andet Brev til Timotheus 1:1",
			"Paulus' 2 Brev til Timotheus 1:1",
			"Paulus' 2. Brev til Timotheus 1:1",
			"Andet Timotheusbrev 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dan)", () => {
		assert.equal(p.parse("Paulus' Brev til Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titusbrevet 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dan)", () => {
		const samples = [
			"Paulus' Brev til Titus 1:1",
			"Titusbrevet 1:1",
			"Titus 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (dan)", () => {
		assert.equal(p.parse("Paulus' Brev til Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonbrevet 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (dan)", () => {
		const samples = [
			"Paulus' Brev til Filemon 1:1",
			"Filemonbrevet 1:1",
			"Filemon 1:1",
			"Filem 1:1",
			"Phlm 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (dan)", () => {
		assert.equal(p.parse("Brevet til Hebræerne 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebræerbrevet 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebræerne 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (dan)", () => {
		const samples = [
			"Brevet til Hebræerne 1:1",
			"Hebræerbrevet 1:1",
			"Hebræerne 1:1",
			"Hebr 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (dan)", () => {
		assert.equal(p.parse("Jakobsbrevet 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakobs Brev 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (dan)", () => {
		const samples = [
			"Jakobsbrevet 1:1",
			"Jakobs Brev 1:1",
			"Jakob 1:1",
			"Jak 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (dan)", () => {
		assert.equal(p.parse("Første Petersbrev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Første Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Første Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Første. Petersbrev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Første. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Første. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petersbrev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petersbrev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Peters Første Brev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Peters 1 Brev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Peters 1. Brev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (dan)", () => {
		const samples = [
			"Første Petersbrev 1:1",
			"Første Peter 1:1",
			"Første Pet 1:1",
			"Første. Petersbrev 1:1",
			"Første. Peter 1:1",
			"Første. Pet 1:1",
			"1 Petersbrev 1:1",
			"1 Peter 1:1",
			"1 Pet 1:1",
			"1. Petersbrev 1:1",
			"1. Peter 1:1",
			"1. Pet 1:1",
			"Peters Første Brev 1:1",
			"Peters 1 Brev 1:1",
			"Peters 1. Brev 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (dan)", () => {
		assert.equal(p.parse("Anden Petersbrev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Anden Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Anden Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Anden. Petersbrev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Anden. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Anden. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petersbrev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petersbrev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Peters Andet Brev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Peters 2 Brev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Peters 2. Brev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Andet Petersbrev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (dan)", () => {
		const samples = [
			"Anden Petersbrev 1:1",
			"Anden Peter 1:1",
			"Anden Pet 1:1",
			"Anden. Petersbrev 1:1",
			"Anden. Peter 1:1",
			"Anden. Pet 1:1",
			"2 Petersbrev 1:1",
			"2 Peter 1:1",
			"2 Pet 1:1",
			"2. Petersbrev 1:1",
			"2. Peter 1:1",
			"2. Pet 1:1",
			"Peters Andet Brev 1:1",
			"Peters 2 Brev 1:1",
			"Peters 2. Brev 1:1",
			"Andet Petersbrev 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (dan)", () => {
		assert.equal(p.parse("Judas' Brev 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judasbrevet 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judasʼ brev 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (dan)", () => {
		const samples = [
			"Judas' Brev 1:1",
			"Judasbrevet 1:1",
			"Judas 1:1",
			"Jude 1:1",
			"Jud 1:1",
			"Judasʼ brev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (dan)", () => {
		assert.equal(p.parse("Tobits Bog 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (dan)", () => {
		const samples = [
			"Tobits Bog 1:1",
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (dan)", () => {
		assert.equal(p.parse("Judits Bog 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Judit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (dan)", () => {
		const samples = [
			"Judits Bog 1:1",
			"Judit 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (dan)", () => {
		assert.equal(p.parse("Baruks Bog 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruk 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (dan)", () => {
		const samples = [
			"Baruks Bog 1:1",
			"Baruk 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (dan)", () => {
		assert.equal(p.parse("Susanna 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (dan)", () => {
		const samples = [
			"Susanna 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (dan)", () => {
		assert.equal(p.parse("Første Makkabæerbog 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Første Makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Første. Makkabæerbog 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Første. Makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Makkabæerbog 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makkabæerbog 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (dan)", () => {
		const samples = [
			"Første Makkabæerbog 1:1",
			"Første Makk 1:1",
			"Første. Makkabæerbog 1:1",
			"Første. Makk 1:1",
			"1 Makkabæerbog 1:1",
			"1 Makk 1:1",
			"1. Makkabæerbog 1:1",
			"1. Makk 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (dan)", () => {
		assert.equal(p.parse("Anden Makkabæerbog 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Anden Makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Anden. Makkabæerbog 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Anden. Makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Makkabæerbog 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makkabæerbog 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (dan)", () => {
		const samples = [
			"Anden Makkabæerbog 1:1",
			"Anden Makk 1:1",
			"Anden. Makkabæerbog 1:1",
			"Anden. Makk 1:1",
			"2 Makkabæerbog 1:1",
			"2 Makk 1:1",
			"2. Makkabæerbog 1:1",
			"2. Makk 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (dan)", () => {
		assert.equal(p.parse("Tredje Makkabæerbog 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tredje Makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tredje. Makkabæerbog 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tredje. Makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Makkabæerbog 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Makkabæerbog 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (dan)", () => {
		const samples = [
			"Tredje Makkabæerbog 1:1",
			"Tredje Makk 1:1",
			"Tredje. Makkabæerbog 1:1",
			"Tredje. Makk 1:1",
			"3 Makkabæerbog 1:1",
			"3 Makk 1:1",
			"3. Makkabæerbog 1:1",
			"3. Makk 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (dan)", () => {
		assert.equal(p.parse("Fjerde Makkabæerbog 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Fjerde Makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Fjerde. Makkabæerbog 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Fjerde. Makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Makkabæerbog 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Makkabæerbog 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (dan)", () => {
		const samples = [
			"Fjerde Makkabæerbog 1:1",
			"Fjerde Makk 1:1",
			"Fjerde. Makkabæerbog 1:1",
			"Fjerde. Makk 1:1",
			"4 Makkabæerbog 1:1",
			"4 Makk 1:1",
			"4. Makkabæerbog 1:1",
			"4. Makk 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (dan)", () => {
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
describe("Parser helper should handle chapters (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (dan)", () => {
		assert.equal(p.parse("Titus 1:1, kapitlerne 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitlerne 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapitel 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitel 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kap. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kap. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kap 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kap 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (dan)", () => {
		assert.equal(p.parse("Exod 1:1 vers 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vers 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 v. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm v. 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 v 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm v 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (dan)", () => {
		assert.equal(p.parse("Exod 1:1 og 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 og 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 jf 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 jf 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (dan)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (dan)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (dan)", () => {
		assert.deepEqual(p.parse("Lev 1 (BPH)").osis_and_translations(), [["Lev.1","BPH"]]);
		assert.deepEqual(p.parse("Lev 1 (DO33)").osis_and_translations(), [["Lev.1","DO33"]]);
		assert.deepEqual(p.parse("Lev 1 (DO92)").osis_and_translations(), [["Lev.1","DO92"]]);
	});
});
describe("Parser helper should handle book ranges (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (dan)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Første Johannes' Brev - Tredje Johannes' Brev").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Første Johannes' Brev – Tredje Johannes' Brev").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Første Johannes' Brev — Tredje Johannes' Brev").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (dan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (dan)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
