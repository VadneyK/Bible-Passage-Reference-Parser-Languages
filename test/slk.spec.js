import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/slk.js";

describe("Localized book Gen (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (slk)", () => {
		assert.equal(p.parse("Kniha stvorenia 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kniha pôvodu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kniha. stvorenia 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kniha. pôvodu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("K. stvorenia 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("K. pôvodu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("K stvorenia 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("K pôvodu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Prvá kniha Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Prvá kniha. Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Prvý list Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Prvý list. Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Prvá Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Prvá. Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Prvý Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Prvý. Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 k Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 k. Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mojžišova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genezis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 M 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gn 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (slk)", () => {
		const samples = [
			"Kniha stvorenia 1:1",
			"Kniha pôvodu 1:1",
			"Kniha. stvorenia 1:1",
			"Kniha. pôvodu 1:1",
			"K. stvorenia 1:1",
			"K. pôvodu 1:1",
			"K stvorenia 1:1",
			"K pôvodu 1:1",
			"Prvá kniha Mojžišova 1:1",
			"Prvá kniha. Mojžišova 1:1",
			"Prvý list Mojžišova 1:1",
			"Prvý list. Mojžišova 1:1",
			"Prvá Mojžišova 1:1",
			"Prvá. Mojžišova 1:1",
			"Prvý Mojžišova 1:1",
			"Prvý. Mojžišova 1:1",
			"1 k Mojžišova 1:1",
			"1 k. Mojžišova 1:1",
			"I Mojžišova 1:1",
			"I. Mojžišova 1:1",
			"1 Mojžišova 1:1",
			"1. Mojžišova 1:1",
			"Genezis 1:1",
			"1 M 1:1",
			"Gen 1:1",
			"Gn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (slk)", () => {
		assert.equal(p.parse("Druhá kniha Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhá kniha. Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhý list Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhý list. Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhá Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhá. Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhý Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhý. Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 k Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 k. Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mojžišova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 M 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ex 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (slk)", () => {
		const samples = [
			"Druhá kniha Mojžišova 1:1",
			"Druhá kniha. Mojžišova 1:1",
			"Druhý list Mojžišova 1:1",
			"Druhý list. Mojžišova 1:1",
			"Druhá Mojžišova 1:1",
			"Druhá. Mojžišova 1:1",
			"Druhý Mojžišova 1:1",
			"Druhý. Mojžišova 1:1",
			"2 k Mojžišova 1:1",
			"2 k. Mojžišova 1:1",
			"II Mojžišova 1:1",
			"II. Mojžišova 1:1",
			"2 Mojžišova 1:1",
			"2. Mojžišova 1:1",
			"Exodus 1:1",
			"Exod 1:1",
			"2 M 1:1",
			"Ex 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (slk)", () => {
		assert.equal(p.parse("Tretia kniha Mojžišova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tretia kniha. Mojžišova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tretia Mojžišova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tretia. Mojžišova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tretí Mojžišova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tretí. Mojžišova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 k Mojžišova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 k. Mojžišova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Mojžišova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. Mojžišova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mojžišova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mojžišova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levitikus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 M 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (slk)", () => {
		const samples = [
			"Tretia kniha Mojžišova 1:1",
			"Tretia kniha. Mojžišova 1:1",
			"Tretia Mojžišova 1:1",
			"Tretia. Mojžišova 1:1",
			"Tretí Mojžišova 1:1",
			"Tretí. Mojžišova 1:1",
			"3 k Mojžišova 1:1",
			"3 k. Mojžišova 1:1",
			"III Mojžišova 1:1",
			"III. Mojžišova 1:1",
			"3 Mojžišova 1:1",
			"3. Mojžišova 1:1",
			"Levitikus 1:1",
			"3 M 1:1",
			"Lev 1:1",
			"Lv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (slk)", () => {
		assert.equal(p.parse("Štvrtá kniha Mojžišova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Štvrtá kniha. Mojžišova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Štvrtá Mojžišova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Štvrtá. Mojžišova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 k Mojžišova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 k. Mojžišova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Mojžišova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. Mojžišova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mojžišova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mojžišova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 M 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nm 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (slk)", () => {
		const samples = [
			"Štvrtá kniha Mojžišova 1:1",
			"Štvrtá kniha. Mojžišova 1:1",
			"Štvrtá Mojžišova 1:1",
			"Štvrtá. Mojžišova 1:1",
			"4 k Mojžišova 1:1",
			"4 k. Mojžišova 1:1",
			"IV Mojžišova 1:1",
			"IV. Mojžišova 1:1",
			"4 Mojžišova 1:1",
			"4. Mojžišova 1:1",
			"Numeri 1:1",
			"4 M 1:1",
			"Num 1:1",
			"Nm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (slk)", () => {
		assert.equal(p.parse("Piata kniha Mojžišova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Piata kniha. Mojžišova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Piata Mojžišova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Piata. Mojžišova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 k Mojžišova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 k. Mojžišova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V Mojžišova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V. Mojžišova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mojžišova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mojžišova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronómium 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 M 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dt 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (slk)", () => {
		const samples = [
			"Piata kniha Mojžišova 1:1",
			"Piata kniha. Mojžišova 1:1",
			"Piata Mojžišova 1:1",
			"Piata. Mojžišova 1:1",
			"5 k Mojžišova 1:1",
			"5 k. Mojžišova 1:1",
			"V Mojžišova 1:1",
			"V. Mojžišova 1:1",
			"5 Mojžišova 1:1",
			"5. Mojžišova 1:1",
			"Deuteronómium 1:1",
			"Deut 1:1",
			"5 M 1:1",
			"Dt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (slk)", () => {
		assert.equal(p.parse("Bél a drak 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bél 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (slk)", () => {
		const samples = [
			"Bél a drak 1:1",
			"Bel 1:1",
			"Bél 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (slk)", () => {
		assert.equal(p.parse("Kniha Sirachovcova 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Kniha. Sirachovcova 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("K. Sirachovcova 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("K Sirachovcova 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirachovcova 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Kniha Sirachovho syna 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Kniha Ekleziastikus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Kniha Sirachovca 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Kniha. Sirachovho syna 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Kniha. Ekleziastikus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Kniha. Sirachovca 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("K. Sirachovho syna 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("K. Ekleziastikus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("K. Sirachovca 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("K Sirachovho syna 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("K Ekleziastikus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("K Sirachovca 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirachovec 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (slk)", () => {
		const samples = [
			"Kniha Sirachovcova 1:1",
			"Kniha. Sirachovcova 1:1",
			"K. Sirachovcova 1:1",
			"K Sirachovcova 1:1",
			"Sirachovcova 1:1",
			"Kniha Sirachovho syna 1:1",
			"Kniha Ekleziastikus 1:1",
			"Kniha Sirachovca 1:1",
			"Kniha. Sirachovho syna 1:1",
			"Kniha. Ekleziastikus 1:1",
			"Kniha. Sirachovca 1:1",
			"K. Sirachovho syna 1:1",
			"K. Ekleziastikus 1:1",
			"K. Sirachovca 1:1",
			"K Sirachovho syna 1:1",
			"K Ekleziastikus 1:1",
			"K Sirachovca 1:1",
			"Sirachovec 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (slk)", () => {
		assert.equal(p.parse("Múdrosti 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Múdrosť 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Múd 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Kniha múdrosti 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (slk)", () => {
		const samples = [
			"Múdrosti 1:1",
			"Múdrosť 1:1",
			"Múd 1:1",
			"Wis 1:1",
			"Kniha múdrosti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (slk)", () => {
		assert.equal(p.parse("Kniha nárekov 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kniha. nárekov 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("K. nárekov 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("K nárekov 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Jeremiášov Plač 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Plač Jeremiášov 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Žalospevy 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Náreky 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Žalosp 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Plač 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Nár 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (slk)", () => {
		const samples = [
			"Kniha nárekov 1:1",
			"Kniha. nárekov 1:1",
			"K. nárekov 1:1",
			"K nárekov 1:1",
			"Jeremiášov Plač 1:1",
			"Plač Jeremiášov 1:1",
			"Žalospevy 1:1",
			"Náreky 1:1",
			"Žalosp 1:1",
			"Plač 1:1",
			"Lam 1:1",
			"Nár 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (slk)", () => {
		assert.equal(p.parse("Jeremiášov list 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (slk)", () => {
		const samples = [
			"Jeremiášov list 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (slk)", () => {
		assert.equal(p.parse("Zjavenie Apoštola Jána 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zjavenie svätého Jána 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zjavenie Jána 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apokalypsa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zjavenie 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zjav 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zjv 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zj 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (slk)", () => {
		const samples = [
			"Zjavenie Apoštola Jána 1:1",
			"Zjavenie svätého Jána 1:1",
			"Zjavenie Jána 1:1",
			"Apokalypsa 1:1",
			"Zjavenie 1:1",
			"Zjav 1:1",
			"Rev 1:1",
			"Zjv 1:1",
			"Zj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (slk)", () => {
		assert.equal(p.parse("Manasesova modlitba 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (slk)", () => {
		const samples = [
			"Manasesova modlitba 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (slk)", () => {
		assert.equal(p.parse("Jošuova 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Józuova 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jozua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jozue 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jošua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Józua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (slk)", () => {
		const samples = [
			"Jošuova 1:1",
			"Józuova 1:1",
			"Iosua 1:1",
			"Jozua 1:1",
			"Jozue 1:1",
			"Jošua 1:1",
			"Józua 1:1",
			"Josh 1:1",
			"Joz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (slk)", () => {
		assert.equal(p.parse("K. sudcov 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("K sudcov 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Sudcovia 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Sudcov 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Sdc 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Sud 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (slk)", () => {
		const samples = [
			"K. sudcov 1:1",
			"K sudcov 1:1",
			"Sudcovia 1:1",
			"Sudcov 1:1",
			"Judg 1:1",
			"Sdc 1:1",
			"Sud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (slk)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rút 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (slk)", () => {
		const samples = [
			"Ruth 1:1",
			"Rút 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (slk)", () => {
		assert.equal(p.parse("Prvá kniha Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvá kniha. Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvý list Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvý list. Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvá Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvá. Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvý Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvý. Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 k Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 k. Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ezdrášova 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvá kniha Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvá kniha. Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvý list Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvý list. Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvá Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvá. Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvý Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Prvý. Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 k Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 k. Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ezdráš 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (slk)", () => {
		const samples = [
			"Prvá kniha Ezdrášova 1:1",
			"Prvá kniha. Ezdrášova 1:1",
			"Prvý list Ezdrášova 1:1",
			"Prvý list. Ezdrášova 1:1",
			"Prvá Ezdrášova 1:1",
			"Prvá. Ezdrášova 1:1",
			"Prvý Ezdrášova 1:1",
			"Prvý. Ezdrášova 1:1",
			"1 k Ezdrášova 1:1",
			"1 k. Ezdrášova 1:1",
			"I Ezdrášova 1:1",
			"I. Ezdrášova 1:1",
			"1 Ezdrášova 1:1",
			"1. Ezdrášova 1:1",
			"1 Ezdráš 1:1",
			"1Esd 1:1",
			"Prvá kniha Ezdráš 1:1",
			"Prvá kniha. Ezdráš 1:1",
			"Prvý list Ezdráš 1:1",
			"Prvý list. Ezdráš 1:1",
			"Prvá Ezdráš 1:1",
			"Prvá. Ezdráš 1:1",
			"Prvý Ezdráš 1:1",
			"Prvý. Ezdráš 1:1",
			"1 k Ezdráš 1:1",
			"1 k. Ezdráš 1:1",
			"I Ezdráš 1:1",
			"I. Ezdráš 1:1",
			"1. Ezdráš 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (slk)", () => {
		assert.equal(p.parse("Druhá kniha Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhá kniha. Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhý list Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhý list. Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhá Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhá. Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhý Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhý. Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 k Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 k. Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ezdrášova 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhá kniha Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhá kniha. Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhý list Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhý list. Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhá Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhá. Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhý Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhý. Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 k Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 k. Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ezdráš 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (slk)", () => {
		const samples = [
			"Druhá kniha Ezdrášova 1:1",
			"Druhá kniha. Ezdrášova 1:1",
			"Druhý list Ezdrášova 1:1",
			"Druhý list. Ezdrášova 1:1",
			"Druhá Ezdrášova 1:1",
			"Druhá. Ezdrášova 1:1",
			"Druhý Ezdrášova 1:1",
			"Druhý. Ezdrášova 1:1",
			"2 k Ezdrášova 1:1",
			"2 k. Ezdrášova 1:1",
			"II Ezdrášova 1:1",
			"II. Ezdrášova 1:1",
			"2 Ezdrášova 1:1",
			"2. Ezdrášova 1:1",
			"2 Ezdráš 1:1",
			"2Esd 1:1",
			"Druhá kniha Ezdráš 1:1",
			"Druhá kniha. Ezdráš 1:1",
			"Druhý list Ezdráš 1:1",
			"Druhý list. Ezdráš 1:1",
			"Druhá Ezdráš 1:1",
			"Druhá. Ezdráš 1:1",
			"Druhý Ezdráš 1:1",
			"Druhý. Ezdráš 1:1",
			"2 k Ezdráš 1:1",
			"2 k. Ezdráš 1:1",
			"II Ezdráš 1:1",
			"II. Ezdráš 1:1",
			"2. Ezdráš 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (slk)", () => {
		assert.equal(p.parse("Ezdráš 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (slk)", () => {
		const samples = [
			"Ezdráš 1:1",
			"Ezra 1:1",
			"Ezd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (slk)", () => {
		assert.equal(p.parse("Izaiáš 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Izajáš 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iz 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (slk)", () => {
		const samples = [
			"Izaiáš 1:1",
			"Izajáš 1:1",
			"Isa 1:1",
			"Iz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (slk)", () => {
		assert.equal(p.parse("Prvá kniha Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Prvá kniha. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Prvý list Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Prvý list. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Prvá Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Prvá. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Prvý Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Prvý. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 k Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 k. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 S 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (slk)", () => {
		const samples = [
			"Prvá kniha Samuelova 1:1",
			"Prvá kniha. Samuelova 1:1",
			"Prvý list Samuelova 1:1",
			"Prvý list. Samuelova 1:1",
			"Prvá Samuelova 1:1",
			"Prvá. Samuelova 1:1",
			"Prvý Samuelova 1:1",
			"Prvý. Samuelova 1:1",
			"1 k Samuelova 1:1",
			"1 k. Samuelova 1:1",
			"I Samuelova 1:1",
			"I. Samuelova 1:1",
			"1 Samuelova 1:1",
			"1. Samuelova 1:1",
			"1 Sam 1:1",
			"1Sam 1:1",
			"1 S 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (slk)", () => {
		assert.equal(p.parse("Druhá kniha Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhá kniha. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý list Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý list. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhá Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhá. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 k Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 k. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 S 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (slk)", () => {
		const samples = [
			"Druhá kniha Samuelova 1:1",
			"Druhá kniha. Samuelova 1:1",
			"Druhý list Samuelova 1:1",
			"Druhý list. Samuelova 1:1",
			"Druhá Samuelova 1:1",
			"Druhá. Samuelova 1:1",
			"Druhý Samuelova 1:1",
			"Druhý. Samuelova 1:1",
			"2 k Samuelova 1:1",
			"2 k. Samuelova 1:1",
			"II Samuelova 1:1",
			"II. Samuelova 1:1",
			"2 Samuelova 1:1",
			"2. Samuelova 1:1",
			"2 Sam 1:1",
			"2Sam 1:1",
			"2 S 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (slk)", () => {
		assert.equal(p.parse("Prvá kniha Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Prvá kniha. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Prvý list Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Prvý list. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Prvá Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Prvá. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Prvý Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Prvý. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 k Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 k. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Tretia kniha Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Tretia kniha. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Tretia Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Tretia. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Tretí Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Tretí. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 k Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 k. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Kráľov 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Krľ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kr 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (slk)", () => {
		const samples = [
			"Prvá kniha Kráľov 1:1",
			"Prvá kniha. Kráľov 1:1",
			"Prvý list Kráľov 1:1",
			"Prvý list. Kráľov 1:1",
			"Prvá Kráľov 1:1",
			"Prvá. Kráľov 1:1",
			"Prvý Kráľov 1:1",
			"Prvý. Kráľov 1:1",
			"1 k Kráľov 1:1",
			"1 k. Kráľov 1:1",
			"I Kráľov 1:1",
			"I. Kráľov 1:1",
			"1 Kráľov 1:1",
			"1. Kráľov 1:1",
			"Tretia kniha Kráľov 1:1",
			"Tretia kniha. Kráľov 1:1",
			"Tretia Kráľov 1:1",
			"Tretia. Kráľov 1:1",
			"Tretí Kráľov 1:1",
			"Tretí. Kráľov 1:1",
			"3 k Kráľov 1:1",
			"3 k. Kráľov 1:1",
			"III Kráľov 1:1",
			"III. Kráľov 1:1",
			"3 Kráľov 1:1",
			"3. Kráľov 1:1",
			"1 Krľ 1:1",
			"1 Kr 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (slk)", () => {
		assert.equal(p.parse("Štvrtá kniha Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Štvrtá kniha. Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Štvrtá Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Štvrtá. Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 k Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 k. Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV. Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhá kniha Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhá kniha. Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhý list Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhý list. Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhá Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhá. Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhý Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhý. Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 k Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 k. Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kráľov 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Krľ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (slk)", () => {
		const samples = [
			"Štvrtá kniha Kráľov 1:1",
			"Štvrtá kniha. Kráľov 1:1",
			"Štvrtá Kráľov 1:1",
			"Štvrtá. Kráľov 1:1",
			"4 k Kráľov 1:1",
			"4 k. Kráľov 1:1",
			"IV Kráľov 1:1",
			"IV. Kráľov 1:1",
			"4 Kráľov 1:1",
			"4. Kráľov 1:1",
			"Druhá kniha Kráľov 1:1",
			"Druhá kniha. Kráľov 1:1",
			"Druhý list Kráľov 1:1",
			"Druhý list. Kráľov 1:1",
			"Druhá Kráľov 1:1",
			"Druhá. Kráľov 1:1",
			"Druhý Kráľov 1:1",
			"Druhý. Kráľov 1:1",
			"2 k Kráľov 1:1",
			"2 k. Kráľov 1:1",
			"II Kráľov 1:1",
			"II. Kráľov 1:1",
			"2 Kráľov 1:1",
			"2. Kráľov 1:1",
			"2 Krľ 1:1",
			"2 Kr 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (slk)", () => {
		assert.equal(p.parse("Prvá kniha Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvá kniha Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvá kniha Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvá kniha. Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvá kniha. Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvá kniha. Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvý list Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvý list Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvý list Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvý list. Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvý list. Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvý list. Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvá Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvá Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvá Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvá. Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvá. Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvá. Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvý Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvý Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvý Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvý. Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvý. Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Prvý. Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 k Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 k Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 k Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 k. Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 k. Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 k. Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronická 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kroník 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Krn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (slk)", () => {
		const samples = [
			"Prvá kniha Paralipomenon 1:1",
			"Prvá kniha Kronická 1:1",
			"Prvá kniha Kroník 1:1",
			"Prvá kniha. Paralipomenon 1:1",
			"Prvá kniha. Kronická 1:1",
			"Prvá kniha. Kroník 1:1",
			"Prvý list Paralipomenon 1:1",
			"Prvý list Kronická 1:1",
			"Prvý list Kroník 1:1",
			"Prvý list. Paralipomenon 1:1",
			"Prvý list. Kronická 1:1",
			"Prvý list. Kroník 1:1",
			"Prvá Paralipomenon 1:1",
			"Prvá Kronická 1:1",
			"Prvá Kroník 1:1",
			"Prvá. Paralipomenon 1:1",
			"Prvá. Kronická 1:1",
			"Prvá. Kroník 1:1",
			"Prvý Paralipomenon 1:1",
			"Prvý Kronická 1:1",
			"Prvý Kroník 1:1",
			"Prvý. Paralipomenon 1:1",
			"Prvý. Kronická 1:1",
			"Prvý. Kroník 1:1",
			"1 k Paralipomenon 1:1",
			"1 k Kronická 1:1",
			"1 k Kroník 1:1",
			"1 k. Paralipomenon 1:1",
			"1 k. Kronická 1:1",
			"1 k. Kroník 1:1",
			"I Paralipomenon 1:1",
			"I Kronická 1:1",
			"I Kroník 1:1",
			"I. Paralipomenon 1:1",
			"I. Kronická 1:1",
			"I. Kroník 1:1",
			"1 Paralipomenon 1:1",
			"1 Kronická 1:1",
			"1 Kroník 1:1",
			"1. Paralipomenon 1:1",
			"1. Kronická 1:1",
			"1. Kroník 1:1",
			"1 Kron 1:1",
			"1 Krn 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (slk)", () => {
		assert.equal(p.parse("Druhá kniha Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá kniha Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá kniha Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá kniha. Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá kniha. Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá kniha. Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý list Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý list Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý list Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý list. Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý list. Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý list. Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá. Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá. Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá. Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý. Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý. Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý. Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 k Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 k Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 k Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 k. Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 k. Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 k. Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronická 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kroník 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Krn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (slk)", () => {
		const samples = [
			"Druhá kniha Paralipomenon 1:1",
			"Druhá kniha Kronická 1:1",
			"Druhá kniha Kroník 1:1",
			"Druhá kniha. Paralipomenon 1:1",
			"Druhá kniha. Kronická 1:1",
			"Druhá kniha. Kroník 1:1",
			"Druhý list Paralipomenon 1:1",
			"Druhý list Kronická 1:1",
			"Druhý list Kroník 1:1",
			"Druhý list. Paralipomenon 1:1",
			"Druhý list. Kronická 1:1",
			"Druhý list. Kroník 1:1",
			"Druhá Paralipomenon 1:1",
			"Druhá Kronická 1:1",
			"Druhá Kroník 1:1",
			"Druhá. Paralipomenon 1:1",
			"Druhá. Kronická 1:1",
			"Druhá. Kroník 1:1",
			"Druhý Paralipomenon 1:1",
			"Druhý Kronická 1:1",
			"Druhý Kroník 1:1",
			"Druhý. Paralipomenon 1:1",
			"Druhý. Kronická 1:1",
			"Druhý. Kroník 1:1",
			"2 k Paralipomenon 1:1",
			"2 k Kronická 1:1",
			"2 k Kroník 1:1",
			"2 k. Paralipomenon 1:1",
			"2 k. Kronická 1:1",
			"2 k. Kroník 1:1",
			"II Paralipomenon 1:1",
			"II Kronická 1:1",
			"II Kroník 1:1",
			"II. Paralipomenon 1:1",
			"II. Kronická 1:1",
			"II. Kroník 1:1",
			"2 Paralipomenon 1:1",
			"2 Kronická 1:1",
			"2 Kroník 1:1",
			"2. Paralipomenon 1:1",
			"2. Kronická 1:1",
			"2. Kroník 1:1",
			"2 Kron 1:1",
			"2 Krn 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (slk)", () => {
		assert.equal(p.parse("Nehemiáš 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (slk)", () => {
		const samples = [
			"Nehemiáš 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (slk)", () => {
		assert.equal(p.parse("Grécke časti knihy Ester 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester (gr.) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester (gr) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester gr. 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester gr 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (slk)", () => {
		const samples = [
			"Grécke časti knihy Ester 1:1",
			"Ester (gr.) 1:1",
			"Ester (gr) 1:1",
			"Ester gr. 1:1",
			"Ester gr 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (slk)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (slk)", () => {
		const samples = [
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (slk)", () => {
		assert.equal(p.parse("Kniha Jóbova 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Kniha. Jóbova 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("K. Jóbova 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("K Jóbova 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jób 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (slk)", () => {
		const samples = [
			"Kniha Jóbova 1:1",
			"Kniha. Jóbova 1:1",
			"K. Jóbova 1:1",
			"K Jóbova 1:1",
			"Job 1:1",
			"Jób 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (slk)", () => {
		assert.equal(p.parse("Kniha žalmov 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Kniha. žalmov 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("K. žalmov 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("K žalmov 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Žaltár 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Žalmy 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Žalm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ž 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (slk)", () => {
		const samples = [
			"Kniha žalmov 1:1",
			"Kniha. žalmov 1:1",
			"K. žalmov 1:1",
			"K žalmov 1:1",
			"Žaltár 1:1",
			"Žalmy 1:1",
			"Žalm 1:1",
			"Ps 1:1",
			"Ž 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (slk)", () => {
		assert.equal(p.parse("Azarjášova modlitba 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (slk)", () => {
		const samples = [
			"Azarjášova modlitba 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (slk)", () => {
		assert.equal(p.parse("Kniha prísloví 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Kniha. prísloví 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("K. prísloví 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("K prísloví 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Príslovia 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prís 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pr 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (slk)", () => {
		const samples = [
			"Kniha prísloví 1:1",
			"Kniha. prísloví 1:1",
			"K. prísloví 1:1",
			"K prísloví 1:1",
			"Príslovia 1:1",
			"Prov 1:1",
			"Prís 1:1",
			"Pr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (slk)", () => {
		assert.equal(p.parse("Kniha kazateľova 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kniha. kazateľova 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("K. kazateľova 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("K kazateľova 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kohelet — Kazateľ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ekleziastes 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kazateľ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kohelet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kaz 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Koh 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (slk)", () => {
		const samples = [
			"Kniha kazateľova 1:1",
			"Kniha. kazateľova 1:1",
			"K. kazateľova 1:1",
			"K kazateľova 1:1",
			"Kohelet — Kazateľ 1:1",
			"Ekleziastes 1:1",
			"Kazateľ 1:1",
			"Kohelet 1:1",
			"Eccl 1:1",
			"Kaz 1:1",
			"Koh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (slk)", () => {
		assert.equal(p.parse("Traja mládenci v rozpálenej peci 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Pieseň mládencov v ohnivej peci 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (slk)", () => {
		const samples = [
			"Traja mládenci v rozpálenej peci 1:1",
			"Pieseň mládencov v ohnivej peci 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (slk)", () => {
		assert.equal(p.parse("Veľpieseň Šalamúnova 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Pieseň Šalamúnova 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Pieseň piesní 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Veľpieseň 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Pieseň 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Pies 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Veľp 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Vľp 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("PŠ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (slk)", () => {
		const samples = [
			"Veľpieseň Šalamúnova 1:1",
			"Pieseň Šalamúnova 1:1",
			"Pieseň piesní 1:1",
			"Veľpieseň 1:1",
			"Pieseň 1:1",
			"Pies 1:1",
			"Song 1:1",
			"Veľp 1:1",
			"Vľp 1:1",
			"PŠ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (slk)", () => {
		assert.equal(p.parse("Jeremiáš 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (slk)", () => {
		const samples = [
			"Jeremiáš 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (slk)", () => {
		assert.equal(p.parse("Ezechiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (slk)", () => {
		const samples = [
			"Ezechiel 1:1",
			"Ezek 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (slk)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (slk)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (slk)", () => {
		assert.equal(p.parse("Hozeáš 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ozeáš 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oz 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (slk)", () => {
		const samples = [
			"Hozeáš 1:1",
			"Ozeáš 1:1",
			"Hos 1:1",
			"Oz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (slk)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (slk)", () => {
		const samples = [
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (slk)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ámos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ám 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (slk)", () => {
		const samples = [
			"Amos 1:1",
			"Ámos 1:1",
			"Am 1:1",
			"Ám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (slk)", () => {
		assert.equal(p.parse("Obadiáš 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obediáš 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdiáš 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (slk)", () => {
		const samples = [
			"Obadiáš 1:1",
			"Obediáš 1:1",
			"Abdiáš 1:1",
			"Obad 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (slk)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonáš 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (slk)", () => {
		const samples = [
			"Jonah 1:1",
			"Jonáš 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (slk)", () => {
		assert.equal(p.parse("Micheáš 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mich 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (slk)", () => {
		const samples = [
			"Micheáš 1:1",
			"Mich 1:1",
			"Mic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (slk)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Náhum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (slk)", () => {
		const samples = [
			"Nahum 1:1",
			"Náhum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (slk)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (slk)", () => {
		const samples = [
			"Habakuk 1:1",
			"Abakuk 1:1",
			"Hab 1:1",
			"Ab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (slk)", () => {
		assert.equal(p.parse("Sofoniáš 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (slk)", () => {
		const samples = [
			"Sofoniáš 1:1",
			"Zeph 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (slk)", () => {
		assert.equal(p.parse("Haggeus 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aggeus 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ageus 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (slk)", () => {
		const samples = [
			"Haggeus 1:1",
			"Aggeus 1:1",
			"Ageus 1:1",
			"Hag 1:1",
			"Ag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (slk)", () => {
		assert.equal(p.parse("Zachariáš 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zach 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (slk)", () => {
		const samples = [
			"Zachariáš 1:1",
			"Zach 1:1",
			"Zech 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (slk)", () => {
		assert.equal(p.parse("Malachiáš 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (slk)", () => {
		const samples = [
			"Malachiáš 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (slk)", () => {
		assert.equal(p.parse("Evanjelium Podľa Matúša 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matúša 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matúš 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (slk)", () => {
		const samples = [
			"Evanjelium Podľa Matúša 1:1",
			"Matúša 1:1",
			"Matúš 1:1",
			"Matt 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (slk)", () => {
		assert.equal(p.parse("Evanjelium Podľa Marka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marek 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (slk)", () => {
		const samples = [
			"Evanjelium Podľa Marka 1:1",
			"Marek 1:1",
			"Marka 1:1",
			"Mark 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (slk)", () => {
		assert.equal(p.parse("Evanjelium Podľa Lukáša 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukáša 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukáš 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (slk)", () => {
		const samples = [
			"Evanjelium Podľa Lukáša 1:1",
			"Lukáša 1:1",
			"Lukáš 1:1",
			"Luke 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (slk)", () => {
		assert.equal(p.parse("Prvý Jánov list 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 J 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prvá kniha Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prvá kniha. Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prvý list Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prvý list. Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prvá Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prvá. Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prvý Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Prvý. Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 k Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 k. Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jánov 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jána 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (slk)", () => {
		const samples = [
			"Prvý Jánov list 1:1",
			"1 Jánov 1:1",
			"1John 1:1",
			"1 Jn 1:1",
			"1 J 1:1",
			"Prvá kniha Jánov 1:1",
			"Prvá kniha. Jánov 1:1",
			"Prvý list Jánov 1:1",
			"Prvý list. Jánov 1:1",
			"Prvá Jánov 1:1",
			"Prvá. Jánov 1:1",
			"Prvý Jánov 1:1",
			"Prvý. Jánov 1:1",
			"1 k Jánov 1:1",
			"1 k. Jánov 1:1",
			"I Jánov 1:1",
			"I. Jánov 1:1",
			"1. Jánov 1:1",
			"1 Jána 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (slk)", () => {
		assert.equal(p.parse("Druhý Jánov list 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 J 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá kniha Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá kniha. Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý list Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý list. Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá. Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý. Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 k Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 k. Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jánov 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jána 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (slk)", () => {
		const samples = [
			"Druhý Jánov list 1:1",
			"2 Jánov 1:1",
			"2John 1:1",
			"2 Jn 1:1",
			"2 J 1:1",
			"Druhá kniha Jánov 1:1",
			"Druhá kniha. Jánov 1:1",
			"Druhý list Jánov 1:1",
			"Druhý list. Jánov 1:1",
			"Druhá Jánov 1:1",
			"Druhá. Jánov 1:1",
			"Druhý Jánov 1:1",
			"Druhý. Jánov 1:1",
			"2 k Jánov 1:1",
			"2 k. Jánov 1:1",
			"II Jánov 1:1",
			"II. Jánov 1:1",
			"2. Jánov 1:1",
			"2 Jána 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (slk)", () => {
		assert.equal(p.parse("Tretí Jánov list 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jánov 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 J 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tretia kniha Jánov 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tretia kniha. Jánov 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tretia Jánov 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tretia. Jánov 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tretí Jánov 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tretí. Jánov 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 k Jánov 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 k. Jánov 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jánov 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Jánov 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jánov 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jána 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (slk)", () => {
		const samples = [
			"Tretí Jánov list 1:1",
			"3 Jánov 1:1",
			"3John 1:1",
			"3 Jn 1:1",
			"3 J 1:1",
			"Tretia kniha Jánov 1:1",
			"Tretia kniha. Jánov 1:1",
			"Tretia Jánov 1:1",
			"Tretia. Jánov 1:1",
			"Tretí Jánov 1:1",
			"Tretí. Jánov 1:1",
			"3 k Jánov 1:1",
			"3 k. Jánov 1:1",
			"III Jánov 1:1",
			"III. Jánov 1:1",
			"3. Jánov 1:1",
			"3 Jána 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (slk)", () => {
		assert.equal(p.parse("Evanjelium Podľa Jána 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jána 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ján 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (slk)", () => {
		const samples = [
			"Evanjelium Podľa Jána 1:1",
			"John 1:1",
			"Jána 1:1",
			"Ján 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (slk)", () => {
		assert.equal(p.parse("Skutky apoštolov 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Skutky 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Sk 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (slk)", () => {
		const samples = [
			"Skutky apoštolov 1:1",
			"Skutky 1:1",
			"Acts 1:1",
			"Sk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (slk)", () => {
		assert.equal(p.parse("List Rimanom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rimanom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rímskym 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rim 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (slk)", () => {
		const samples = [
			"List Rimanom 1:1",
			"Rimanom 1:1",
			"Rímskym 1:1",
			"Rim 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (slk)", () => {
		assert.equal(p.parse("Prvá kniha Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvá kniha Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvá kniha. Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvá kniha. Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvý list Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvý list Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvý list. Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvý list. Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvá Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvá Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvá. Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvá. Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvý Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvý Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvý. Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Prvý. Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 k Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 k Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 k. Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 k. Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinťanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (slk)", () => {
		const samples = [
			"Prvá kniha Korintským 1:1",
			"Prvá kniha Korinťanom 1:1",
			"Prvá kniha. Korintským 1:1",
			"Prvá kniha. Korinťanom 1:1",
			"Prvý list Korintským 1:1",
			"Prvý list Korinťanom 1:1",
			"Prvý list. Korintským 1:1",
			"Prvý list. Korinťanom 1:1",
			"Prvá Korintským 1:1",
			"Prvá Korinťanom 1:1",
			"Prvá. Korintským 1:1",
			"Prvá. Korinťanom 1:1",
			"Prvý Korintským 1:1",
			"Prvý Korinťanom 1:1",
			"Prvý. Korintským 1:1",
			"Prvý. Korinťanom 1:1",
			"1 k Korintským 1:1",
			"1 k Korinťanom 1:1",
			"1 k. Korintským 1:1",
			"1 k. Korinťanom 1:1",
			"I Korintským 1:1",
			"I Korinťanom 1:1",
			"I. Korintským 1:1",
			"I. Korinťanom 1:1",
			"1 Korintským 1:1",
			"1 Korinťanom 1:1",
			"1. Korintským 1:1",
			"1. Korinťanom 1:1",
			"1 Kor 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (slk)", () => {
		assert.equal(p.parse("Druhá kniha Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá kniha Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá kniha. Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá kniha. Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý list Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý list Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý list. Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý list. Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá. Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá. Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý. Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý. Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 k Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 k Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 k. Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 k. Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinťanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (slk)", () => {
		const samples = [
			"Druhá kniha Korintským 1:1",
			"Druhá kniha Korinťanom 1:1",
			"Druhá kniha. Korintským 1:1",
			"Druhá kniha. Korinťanom 1:1",
			"Druhý list Korintským 1:1",
			"Druhý list Korinťanom 1:1",
			"Druhý list. Korintským 1:1",
			"Druhý list. Korinťanom 1:1",
			"Druhá Korintským 1:1",
			"Druhá Korinťanom 1:1",
			"Druhá. Korintským 1:1",
			"Druhá. Korinťanom 1:1",
			"Druhý Korintským 1:1",
			"Druhý Korinťanom 1:1",
			"Druhý. Korintským 1:1",
			"Druhý. Korinťanom 1:1",
			"2 k Korintským 1:1",
			"2 k Korinťanom 1:1",
			"2 k. Korintským 1:1",
			"2 k. Korinťanom 1:1",
			"II Korintským 1:1",
			"II Korinťanom 1:1",
			"II. Korintským 1:1",
			"II. Korinťanom 1:1",
			"2 Korintským 1:1",
			"2 Korinťanom 1:1",
			"2. Korintským 1:1",
			"2. Korinťanom 1:1",
			"2 Kor 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (slk)", () => {
		assert.equal(p.parse("List Galaťanom 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatským 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaťanom 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (slk)", () => {
		const samples = [
			"List Galaťanom 1:1",
			"Galatským 1:1",
			"Galaťanom 1:1",
			"Gal 1:1",
			"Ga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (slk)", () => {
		assert.equal(p.parse("List Efezanom 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efezanom 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efezským 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (slk)", () => {
		const samples = [
			"List Efezanom 1:1",
			"Efezanom 1:1",
			"Efezským 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (slk)", () => {
		assert.equal(p.parse("List Filipanom 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipanom 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipským 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (slk)", () => {
		const samples = [
			"List Filipanom 1:1",
			"Filipanom 1:1",
			"Filipským 1:1",
			"Phil 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (slk)", () => {
		assert.equal(p.parse("List Kolosanom 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosenským 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosanom 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (slk)", () => {
		const samples = [
			"List Kolosanom 1:1",
			"Kolosenským 1:1",
			"Kolosanom 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (slk)", () => {
		assert.equal(p.parse("Prvá kniha Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá kniha Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá kniha Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá kniha Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá kniha. Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá kniha. Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá kniha. Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá kniha. Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý list Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý list Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý list Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý list Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý list. Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý list. Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý list. Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý list. Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá. Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá. Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá. Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvá. Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý. Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý. Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý. Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Prvý. Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 k Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 k Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 k Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 k Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 k. Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 k. Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 k. Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 k. Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Solúnčanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Solúnskym 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Sol 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (slk)", () => {
		const samples = [
			"Prvá kniha Tesaloničanom 1:1",
			"Prvá kniha Tesalonickým 1:1",
			"Prvá kniha Solúnčanom 1:1",
			"Prvá kniha Solúnskym 1:1",
			"Prvá kniha. Tesaloničanom 1:1",
			"Prvá kniha. Tesalonickým 1:1",
			"Prvá kniha. Solúnčanom 1:1",
			"Prvá kniha. Solúnskym 1:1",
			"Prvý list Tesaloničanom 1:1",
			"Prvý list Tesalonickým 1:1",
			"Prvý list Solúnčanom 1:1",
			"Prvý list Solúnskym 1:1",
			"Prvý list. Tesaloničanom 1:1",
			"Prvý list. Tesalonickým 1:1",
			"Prvý list. Solúnčanom 1:1",
			"Prvý list. Solúnskym 1:1",
			"Prvá Tesaloničanom 1:1",
			"Prvá Tesalonickým 1:1",
			"Prvá Solúnčanom 1:1",
			"Prvá Solúnskym 1:1",
			"Prvá. Tesaloničanom 1:1",
			"Prvá. Tesalonickým 1:1",
			"Prvá. Solúnčanom 1:1",
			"Prvá. Solúnskym 1:1",
			"Prvý Tesaloničanom 1:1",
			"Prvý Tesalonickým 1:1",
			"Prvý Solúnčanom 1:1",
			"Prvý Solúnskym 1:1",
			"Prvý. Tesaloničanom 1:1",
			"Prvý. Tesalonickým 1:1",
			"Prvý. Solúnčanom 1:1",
			"Prvý. Solúnskym 1:1",
			"1 k Tesaloničanom 1:1",
			"1 k Tesalonickým 1:1",
			"1 k Solúnčanom 1:1",
			"1 k Solúnskym 1:1",
			"1 k. Tesaloničanom 1:1",
			"1 k. Tesalonickým 1:1",
			"1 k. Solúnčanom 1:1",
			"1 k. Solúnskym 1:1",
			"I Tesaloničanom 1:1",
			"I Tesalonickým 1:1",
			"I Solúnčanom 1:1",
			"I Solúnskym 1:1",
			"I. Tesaloničanom 1:1",
			"I. Tesalonickým 1:1",
			"I. Solúnčanom 1:1",
			"I. Solúnskym 1:1",
			"1 Tesaloničanom 1:1",
			"1 Tesalonickým 1:1",
			"1 Solúnčanom 1:1",
			"1 Solúnskym 1:1",
			"1. Tesaloničanom 1:1",
			"1. Tesalonickým 1:1",
			"1. Solúnčanom 1:1",
			"1. Solúnskym 1:1",
			"1Thess 1:1",
			"1 Sol 1:1",
			"1 Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (slk)", () => {
		assert.equal(p.parse("Druhá kniha Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá kniha Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá kniha Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá kniha Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá kniha. Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá kniha. Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá kniha. Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá kniha. Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý list Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý list Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý list Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý list Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý list. Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý list. Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý list. Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý list. Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá. Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá. Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá. Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá. Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý. Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý. Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý. Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý. Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 k Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 k Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 k Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 k Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 k. Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 k. Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 k. Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 k. Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Solúnčanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Solúnskym 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (slk)", () => {
		const samples = [
			"Druhá kniha Tesaloničanom 1:1",
			"Druhá kniha Tesalonickým 1:1",
			"Druhá kniha Solúnčanom 1:1",
			"Druhá kniha Solúnskym 1:1",
			"Druhá kniha. Tesaloničanom 1:1",
			"Druhá kniha. Tesalonickým 1:1",
			"Druhá kniha. Solúnčanom 1:1",
			"Druhá kniha. Solúnskym 1:1",
			"Druhý list Tesaloničanom 1:1",
			"Druhý list Tesalonickým 1:1",
			"Druhý list Solúnčanom 1:1",
			"Druhý list Solúnskym 1:1",
			"Druhý list. Tesaloničanom 1:1",
			"Druhý list. Tesalonickým 1:1",
			"Druhý list. Solúnčanom 1:1",
			"Druhý list. Solúnskym 1:1",
			"Druhá Tesaloničanom 1:1",
			"Druhá Tesalonickým 1:1",
			"Druhá Solúnčanom 1:1",
			"Druhá Solúnskym 1:1",
			"Druhá. Tesaloničanom 1:1",
			"Druhá. Tesalonickým 1:1",
			"Druhá. Solúnčanom 1:1",
			"Druhá. Solúnskym 1:1",
			"Druhý Tesaloničanom 1:1",
			"Druhý Tesalonickým 1:1",
			"Druhý Solúnčanom 1:1",
			"Druhý Solúnskym 1:1",
			"Druhý. Tesaloničanom 1:1",
			"Druhý. Tesalonickým 1:1",
			"Druhý. Solúnčanom 1:1",
			"Druhý. Solúnskym 1:1",
			"2 k Tesaloničanom 1:1",
			"2 k Tesalonickým 1:1",
			"2 k Solúnčanom 1:1",
			"2 k Solúnskym 1:1",
			"2 k. Tesaloničanom 1:1",
			"2 k. Tesalonickým 1:1",
			"2 k. Solúnčanom 1:1",
			"2 k. Solúnskym 1:1",
			"II Tesaloničanom 1:1",
			"II Tesalonickým 1:1",
			"II Solúnčanom 1:1",
			"II Solúnskym 1:1",
			"II. Tesaloničanom 1:1",
			"II. Tesalonickým 1:1",
			"II. Solúnčanom 1:1",
			"II. Solúnskym 1:1",
			"2 Tesaloničanom 1:1",
			"2 Tesalonickým 1:1",
			"2 Solúnčanom 1:1",
			"2 Solúnskym 1:1",
			"2. Tesaloničanom 1:1",
			"2. Tesalonickým 1:1",
			"2. Solúnčanom 1:1",
			"2. Solúnskym 1:1",
			"2Thess 1:1",
			"2 Sol 1:1",
			"2 Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (slk)", () => {
		assert.equal(p.parse("Prvá kniha Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvá kniha Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvá kniha. Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvá kniha. Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvý list Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvý list Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvý list. Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvý list. Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvá Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvá Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvá. Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvá. Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvý Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvý Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvý. Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Prvý. Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 k Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 k Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 k. Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 k. Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (slk)", () => {
		const samples = [
			"Prvá kniha Timotejovi 1:1",
			"Prvá kniha Timoteovi 1:1",
			"Prvá kniha. Timotejovi 1:1",
			"Prvá kniha. Timoteovi 1:1",
			"Prvý list Timotejovi 1:1",
			"Prvý list Timoteovi 1:1",
			"Prvý list. Timotejovi 1:1",
			"Prvý list. Timoteovi 1:1",
			"Prvá Timotejovi 1:1",
			"Prvá Timoteovi 1:1",
			"Prvá. Timotejovi 1:1",
			"Prvá. Timoteovi 1:1",
			"Prvý Timotejovi 1:1",
			"Prvý Timoteovi 1:1",
			"Prvý. Timotejovi 1:1",
			"Prvý. Timoteovi 1:1",
			"1 k Timotejovi 1:1",
			"1 k Timoteovi 1:1",
			"1 k. Timotejovi 1:1",
			"1 k. Timoteovi 1:1",
			"I Timotejovi 1:1",
			"I Timoteovi 1:1",
			"I. Timotejovi 1:1",
			"I. Timoteovi 1:1",
			"1 Timotejovi 1:1",
			"1 Timoteovi 1:1",
			"1. Timotejovi 1:1",
			"1. Timoteovi 1:1",
			"1 Tim 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (slk)", () => {
		assert.equal(p.parse("Druhá kniha Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá kniha Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá kniha. Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá kniha. Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý list Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý list Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý list. Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý list. Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá. Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá. Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý. Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý. Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 k Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 k Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 k. Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 k. Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (slk)", () => {
		const samples = [
			"Druhá kniha Timotejovi 1:1",
			"Druhá kniha Timoteovi 1:1",
			"Druhá kniha. Timotejovi 1:1",
			"Druhá kniha. Timoteovi 1:1",
			"Druhý list Timotejovi 1:1",
			"Druhý list Timoteovi 1:1",
			"Druhý list. Timotejovi 1:1",
			"Druhý list. Timoteovi 1:1",
			"Druhá Timotejovi 1:1",
			"Druhá Timoteovi 1:1",
			"Druhá. Timotejovi 1:1",
			"Druhá. Timoteovi 1:1",
			"Druhý Timotejovi 1:1",
			"Druhý Timoteovi 1:1",
			"Druhý. Timotejovi 1:1",
			"Druhý. Timoteovi 1:1",
			"2 k Timotejovi 1:1",
			"2 k Timoteovi 1:1",
			"2 k. Timotejovi 1:1",
			"2 k. Timoteovi 1:1",
			"II Timotejovi 1:1",
			"II Timoteovi 1:1",
			"II. Timotejovi 1:1",
			"II. Timoteovi 1:1",
			"2 Timotejovi 1:1",
			"2 Timoteovi 1:1",
			"2. Timotejovi 1:1",
			"2. Timoteovi 1:1",
			"2 Tim 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (slk)", () => {
		assert.equal(p.parse("List Títovi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Títovi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tít 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (slk)", () => {
		const samples = [
			"List Títovi 1:1",
			"Títovi 1:1",
			"Titus 1:1",
			"Tít 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (slk)", () => {
		assert.equal(p.parse("List Filemónovi 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonovi 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (slk)", () => {
		const samples = [
			"List Filemónovi 1:1",
			"Filemonovi 1:1",
			"Filem 1:1",
			"Phlm 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (slk)", () => {
		assert.equal(p.parse("List Hebrejom 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrejom 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Židom 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Žid 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (slk)", () => {
		const samples = [
			"List Hebrejom 1:1",
			"Hebrejom 1:1",
			"Židom 1:1",
			"Hebr 1:1",
			"Heb 1:1",
			"Žid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (slk)", () => {
		assert.equal(p.parse("Jakubov List 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakubov 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jk 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakuba 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (slk)", () => {
		const samples = [
			"Jakubov List 1:1",
			"Jakubov 1:1",
			"Jak 1:1",
			"Jas 1:1",
			"Jk 1:1",
			"Jakuba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (slk)", () => {
		assert.equal(p.parse("Prvý Petrov list 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prvá kniha Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prvá kniha. Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prvý list Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prvý list. Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prvá Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prvá. Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prvý Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Prvý. Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 k Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 k. Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrov 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petra 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (slk)", () => {
		const samples = [
			"Prvý Petrov list 1:1",
			"1 Petrov 1:1",
			"1 Pt 1:1",
			"1Pet 1:1",
			"Prvá kniha Petrov 1:1",
			"Prvá kniha. Petrov 1:1",
			"Prvý list Petrov 1:1",
			"Prvý list. Petrov 1:1",
			"Prvá Petrov 1:1",
			"Prvá. Petrov 1:1",
			"Prvý Petrov 1:1",
			"Prvý. Petrov 1:1",
			"1 k Petrov 1:1",
			"1 k. Petrov 1:1",
			"I Petrov 1:1",
			"I. Petrov 1:1",
			"1. Petrov 1:1",
			"1 Petra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (slk)", () => {
		assert.equal(p.parse("Druhý Petrov list 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá kniha Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá kniha. Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý list Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý list. Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá. Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý. Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 k Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 k. Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrov 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petra 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (slk)", () => {
		const samples = [
			"Druhý Petrov list 1:1",
			"2 Petrov 1:1",
			"2 Pt 1:1",
			"2Pet 1:1",
			"Druhá kniha Petrov 1:1",
			"Druhá kniha. Petrov 1:1",
			"Druhý list Petrov 1:1",
			"Druhý list. Petrov 1:1",
			"Druhá Petrov 1:1",
			"Druhá. Petrov 1:1",
			"Druhý Petrov 1:1",
			"Druhý. Petrov 1:1",
			"2 k Petrov 1:1",
			"2 k. Petrov 1:1",
			"II Petrov 1:1",
			"II. Petrov 1:1",
			"2. Petrov 1:1",
			"2 Petra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (slk)", () => {
		assert.equal(p.parse("Júdov List 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Júdov 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Júd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (slk)", () => {
		const samples = [
			"Júdov List 1:1",
			"Júdov 1:1",
			"Jude 1:1",
			"Júd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (slk)", () => {
		assert.equal(p.parse("Tobiáš 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (slk)", () => {
		const samples = [
			"Tobiáš 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (slk)", () => {
		assert.equal(p.parse("Kniha Juditina 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Kniha. Juditina 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("K. Juditina 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("K Juditina 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Judita 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Judit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (slk)", () => {
		const samples = [
			"Kniha Juditina 1:1",
			"Kniha. Juditina 1:1",
			"K. Juditina 1:1",
			"K Juditina 1:1",
			"Judita 1:1",
			"Judit 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (slk)", () => {
		assert.equal(p.parse("Proroctvo Baruchovo 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruch 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (slk)", () => {
		const samples = [
			"Proroctvo Baruchovo 1:1",
			"Baruch 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (slk)", () => {
		assert.equal(p.parse("Zuzana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Zuzane 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (slk)", () => {
		const samples = [
			"Zuzana 1:1",
			"Zuzane 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (slk)", () => {
		assert.equal(p.parse("Prvá kniha Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Prvá kniha. Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Prvý list Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Prvý list. Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Prvá Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Prvá. Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Prvý Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Prvý. Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 k Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 k. Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Machabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Prvá Makabejcov 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mach 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (slk)", () => {
		const samples = [
			"Prvá kniha Machabejcov 1:1",
			"Prvá kniha. Machabejcov 1:1",
			"Prvý list Machabejcov 1:1",
			"Prvý list. Machabejcov 1:1",
			"Prvá Machabejcov 1:1",
			"Prvá. Machabejcov 1:1",
			"Prvý Machabejcov 1:1",
			"Prvý. Machabejcov 1:1",
			"1 k Machabejcov 1:1",
			"1 k. Machabejcov 1:1",
			"I Machabejcov 1:1",
			"I. Machabejcov 1:1",
			"1 Machabejcov 1:1",
			"1. Machabejcov 1:1",
			"Prvá Makabejcov 1:1",
			"1 Mach 1:1",
			"1 Mak 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (slk)", () => {
		assert.equal(p.parse("Druhá kniha Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhá kniha. Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhý list Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhý list. Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhá Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhá. Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhý Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhý. Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 k Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 k. Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Machabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhá kniha Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhá kniha. Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhý list Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhý list. Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhá Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhá. Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhý Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhý. Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 k Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 k. Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabejcov 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mach 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (slk)", () => {
		const samples = [
			"Druhá kniha Machabejcov 1:1",
			"Druhá kniha. Machabejcov 1:1",
			"Druhý list Machabejcov 1:1",
			"Druhý list. Machabejcov 1:1",
			"Druhá Machabejcov 1:1",
			"Druhá. Machabejcov 1:1",
			"Druhý Machabejcov 1:1",
			"Druhý. Machabejcov 1:1",
			"2 k Machabejcov 1:1",
			"2 k. Machabejcov 1:1",
			"II Machabejcov 1:1",
			"II. Machabejcov 1:1",
			"2 Machabejcov 1:1",
			"2. Machabejcov 1:1",
			"Druhá kniha Makabejcov 1:1",
			"Druhá kniha. Makabejcov 1:1",
			"Druhý list Makabejcov 1:1",
			"Druhý list. Makabejcov 1:1",
			"Druhá Makabejcov 1:1",
			"Druhá. Makabejcov 1:1",
			"Druhý Makabejcov 1:1",
			"Druhý. Makabejcov 1:1",
			"2 k Makabejcov 1:1",
			"2 k. Makabejcov 1:1",
			"II Makabejcov 1:1",
			"II. Makabejcov 1:1",
			"2 Makabejcov 1:1",
			"2. Makabejcov 1:1",
			"2 Mach 1:1",
			"2 Mak 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (slk)", () => {
		assert.equal(p.parse("Tretia kniha Machabejcov 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tretia kniha. Machabejcov 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tretia Machabejcov 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tretia. Machabejcov 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tretí Machabejcov 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tretí. Machabejcov 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 k Machabejcov 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 k. Machabejcov 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Machabejcov 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Machabejcov 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Machabejcov 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Machabejcov 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mach 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (slk)", () => {
		const samples = [
			"Tretia kniha Machabejcov 1:1",
			"Tretia kniha. Machabejcov 1:1",
			"Tretia Machabejcov 1:1",
			"Tretia. Machabejcov 1:1",
			"Tretí Machabejcov 1:1",
			"Tretí. Machabejcov 1:1",
			"3 k Machabejcov 1:1",
			"3 k. Machabejcov 1:1",
			"III Machabejcov 1:1",
			"III. Machabejcov 1:1",
			"3 Machabejcov 1:1",
			"3. Machabejcov 1:1",
			"3 Mach 1:1",
			"3 Mak 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (slk)", () => {
		assert.equal(p.parse("Štvrtá kniha Machabejcov 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Štvrtá kniha. Machabejcov 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Štvrtá Machabejcov 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Štvrtá. Machabejcov 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 k Machabejcov 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 k. Machabejcov 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Machabejcov 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Machabejcov 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Machabejcov 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Machabejcov 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mach 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (slk)", () => {
		const samples = [
			"Štvrtá kniha Machabejcov 1:1",
			"Štvrtá kniha. Machabejcov 1:1",
			"Štvrtá Machabejcov 1:1",
			"Štvrtá. Machabejcov 1:1",
			"4 k Machabejcov 1:1",
			"4 k. Machabejcov 1:1",
			"IV Machabejcov 1:1",
			"IV. Machabejcov 1:1",
			"4 Machabejcov 1:1",
			"4. Machabejcov 1:1",
			"4 Mach 1:1",
			"4 Mak 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (slk)", () => {
		assert.equal(p.parse("Titus 1:1 až 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1až2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 až 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (slk)", () => {
		assert.equal(p.parse("Titus 1:1, kapitoly 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitoly 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapitole 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitole 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapitolu 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitolu 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapitol 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitol 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, hlavy 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 hlavy 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kap. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kap. 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (slk)", () => {
		assert.equal(p.parse("Exod 1:1 veršov 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm veršov 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (slk)", () => {
		assert.equal(p.parse("Exod 1:1 porov 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 porov 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 pozri 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 pozri 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 alebo 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 alebo 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 a 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 a 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (slk)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (slk)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (slk)", () => {
		assert.deepEqual(p.parse("Lev 1 (SEB)").osis_and_translations(), [["Lev.1","SEB"]]);
	});
});
describe("Parser helper should handle book ranges (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (slk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Prvý Jánov list až Tretí Jánov list").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Prvý Jánov list - Tretí Jánov list").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (slk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
describe("Custom tests (slk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should not read a verse number as the start of the next book's name", () => {
		assert.equal(p.parse("Am 1:1m").osis(), "Amos.1.1");
	});
});
