import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/isl.js";

describe("Localized book Gen (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (isl)", () => {
		assert.equal(p.parse("1 Mósebók 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mós 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mósebók 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mós 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Mósebók 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Mós 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. Mósebók 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. Mós 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Fyrsta bók Móse 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Fyrsta Mósebók 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1Mós 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (isl)", () => {
		const samples = [
			"1 Mósebók 1:1",
			"1 Mós 1:1",
			"1. Mósebók 1:1",
			"1. Mós 1:1",
			"I Mósebók 1:1",
			"I Mós 1:1",
			"I. Mósebók 1:1",
			"I. Mós 1:1",
			"Fyrsta bók Móse 1:1",
			"Fyrsta Mósebók 1:1",
			"Genesis 1:1",
			"1Mós 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (isl)", () => {
		assert.equal(p.parse("2 Mósebók 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mós 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mósebók 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mós 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Mósebók 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Mós 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. Mósebók 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. Mós 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Önnur bók Móse 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Önnur Mósebók 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2Mós 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (isl)", () => {
		const samples = [
			"2 Mósebók 1:1",
			"2 Mós 1:1",
			"2. Mósebók 1:1",
			"2. Mós 1:1",
			"II Mósebók 1:1",
			"II Mós 1:1",
			"II. Mósebók 1:1",
			"II. Mós 1:1",
			"Önnur bók Móse 1:1",
			"Önnur Mósebók 1:1",
			"Exodus 1:1",
			"Exod 1:1",
			"2Mós 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (isl)", () => {
		assert.equal(p.parse("3 Mósebók 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mós 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mósebók 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mós 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Mósebók 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Mós 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. Mósebók 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. Mós 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Þriðja bók Móse 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Þriðja Mósebók 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leviticus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3Mós 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (isl)", () => {
		const samples = [
			"3 Mósebók 1:1",
			"3 Mós 1:1",
			"3. Mósebók 1:1",
			"3. Mós 1:1",
			"III Mósebók 1:1",
			"III Mós 1:1",
			"III. Mósebók 1:1",
			"III. Mós 1:1",
			"Þriðja bók Móse 1:1",
			"Þriðja Mósebók 1:1",
			"Leviticus 1:1",
			"3Mós 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (isl)", () => {
		assert.equal(p.parse("4 Mósebók 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mós 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mósebók 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mós 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Mósebók 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Mós 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. Mósebók 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. Mós 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Fjórða bók Móse 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Fjórða Mósebók 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4Mós 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (isl)", () => {
		const samples = [
			"4 Mósebók 1:1",
			"4 Mós 1:1",
			"4. Mósebók 1:1",
			"4. Mós 1:1",
			"IV Mósebók 1:1",
			"IV Mós 1:1",
			"IV. Mósebók 1:1",
			"IV. Mós 1:1",
			"Fjórða bók Móse 1:1",
			"Fjórða Mósebók 1:1",
			"Numeri 1:1",
			"4Mós 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (isl)", () => {
		assert.equal(p.parse("5 Mósebók 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mós 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mósebók 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mós 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V Mósebók 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V Mós 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V. Mósebók 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V. Mós 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Fimmta bók Móse 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Fimmta Mósebók 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronomium 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5Mós 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (isl)", () => {
		const samples = [
			"5 Mósebók 1:1",
			"5 Mós 1:1",
			"5. Mósebók 1:1",
			"5. Mós 1:1",
			"V Mósebók 1:1",
			"V Mós 1:1",
			"V. Mósebók 1:1",
			"V. Mós 1:1",
			"Fimmta bók Móse 1:1",
			"Fimmta Mósebók 1:1",
			"Deuteronomium 1:1",
			"Deut 1:1",
			"5Mós 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (isl)", () => {
		assert.equal(p.parse("Bel og drekinn 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (isl)", () => {
		const samples = [
			"Bel og drekinn 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (isl)", () => {
		assert.equal(p.parse("Síraksbók 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sír 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (isl)", () => {
		const samples = [
			"Síraksbók 1:1",
			"Sir 1:1",
			"Sír 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (isl)", () => {
		assert.equal(p.parse("Speki Salómons 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("SSal 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (isl)", () => {
		const samples = [
			"Speki Salómons 1:1",
			"SSal 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (isl)", () => {
		assert.equal(p.parse("Harmljóðin 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Hlj 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (isl)", () => {
		const samples = [
			"Harmljóðin 1:1",
			"Hlj 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (isl)", () => {
		assert.equal(p.parse("Bréf Jeremía 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("BJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (isl)", () => {
		const samples = [
			"Bréf Jeremía 1:1",
			"EpJer 1:1",
			"BJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (isl)", () => {
		assert.equal(p.parse("Opinberunarbók Jóhannesar 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Opinberun Jóhannesar 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Opinberunarbókin 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Opb 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (isl)", () => {
		const samples = [
			"Opinberunarbók Jóhannesar 1:1",
			"Opinberun Jóhannesar 1:1",
			"Opinberunarbókin 1:1",
			"Opb 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (isl)", () => {
		assert.equal(p.parse("Bæn Manasse 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("BMn 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (isl)", () => {
		const samples = [
			"Bæn Manasse 1:1",
			"PrMan 1:1",
			"BMn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (isl)", () => {
		assert.equal(p.parse("Jósuabók 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jósúabók 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jós 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (isl)", () => {
		const samples = [
			"Jósuabók 1:1",
			"Jósúabók 1:1",
			"Josh 1:1",
			"Jós 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (isl)", () => {
		assert.equal(p.parse("Dómarabókin 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Dómarabók 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Dóm 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (isl)", () => {
		const samples = [
			"Dómarabókin 1:1",
			"Dómarabók 1:1",
			"Judg 1:1",
			"Dóm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (isl)", () => {
		assert.equal(p.parse("Rutarbók 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (isl)", () => {
		const samples = [
			"Rutarbók 1:1",
			"Ruth 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (isl)", () => {
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (isl)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (isl)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (isl)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (isl)", () => {
		assert.equal(p.parse("Jesaja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jes 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (isl)", () => {
		const samples = [
			"Jesaja 1:1",
			"Isa 1:1",
			"Jes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (isl)", () => {
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fyrri Samúelsbók 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (isl)", () => {
		const samples = [
			"1 Sam 1:1",
			"1. Sam 1:1",
			"I Sam 1:1",
			"I. Sam 1:1",
			"Fyrri Samúelsbók 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (isl)", () => {
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Síðari Samúelsbók 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (isl)", () => {
		const samples = [
			"2 Sam 1:1",
			"2. Sam 1:1",
			"II Sam 1:1",
			"II. Sam 1:1",
			"Síðari Samúelsbók 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (isl)", () => {
		assert.equal(p.parse("1 Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fyrri bók konunganna 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fyrri Konungabók 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fyrri konungabók 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (isl)", () => {
		const samples = [
			"1 Kon 1:1",
			"1. Kon 1:1",
			"I Kon 1:1",
			"I. Kon 1:1",
			"Fyrri bók konunganna 1:1",
			"Fyrri Konungabók 1:1",
			"Fyrri konungabók 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (isl)", () => {
		assert.equal(p.parse("2 Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Síðari bók konunganna 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Síðari Konungabók 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Síðari konungabók 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (isl)", () => {
		const samples = [
			"2 Kon 1:1",
			"2. Kon 1:1",
			"II Kon 1:1",
			"II. Kon 1:1",
			"Síðari bók konunganna 1:1",
			"Síðari Konungabók 1:1",
			"Síðari konungabók 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (isl)", () => {
		assert.equal(p.parse("1 Kro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fyrri Kroníkubók 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fyrri kroníkubók 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (isl)", () => {
		const samples = [
			"1 Kro 1:1",
			"1. Kro 1:1",
			"I Kro 1:1",
			"I. Kro 1:1",
			"Fyrri Kroníkubók 1:1",
			"Fyrri kroníkubók 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (isl)", () => {
		assert.equal(p.parse("2 Kro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Síðari Kroníkubók 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Síðari kroníkubók 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (isl)", () => {
		const samples = [
			"2 Kro 1:1",
			"2. Kro 1:1",
			"II Kro 1:1",
			"II. Kro 1:1",
			"Síðari Kroníkubók 1:1",
			"Síðari kroníkubók 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (isl)", () => {
		assert.equal(p.parse("Esrabók 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (isl)", () => {
		const samples = [
			"Esrabók 1:1",
			"Ezra 1:1",
			"Esr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (isl)", () => {
		assert.equal(p.parse("Nehemíabók 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (isl)", () => {
		const samples = [
			"Nehemíabók 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (isl)", () => {
		assert.equal(p.parse("Esterarbók hin gríska 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esterarbók (með viðaukum) 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (isl)", () => {
		const samples = [
			"Esterarbók hin gríska 1:1",
			"GkEsth 1:1",
			"Esterarbók (með viðaukum) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (isl)", () => {
		assert.equal(p.parse("Esterarbók 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (isl)", () => {
		const samples = [
			"Esterarbók 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (isl)", () => {
		assert.equal(p.parse("Jobsbók 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (isl)", () => {
		const samples = [
			"Jobsbók 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (isl)", () => {
		assert.equal(p.parse("Sálmur 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sálmarnir 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Slm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (isl)", () => {
		const samples = [
			"Sálmur 1:1",
			"Sálmarnir 1:1",
			"Slm 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (isl)", () => {
		assert.equal(p.parse("Bæn Asarja 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (isl)", () => {
		const samples = [
			"Bæn Asarja 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (isl)", () => {
		assert.equal(p.parse("Orðskviðirnir 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Okv 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (isl)", () => {
		const samples = [
			"Orðskviðirnir 1:1",
			"Prov 1:1",
			"Okv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (isl)", () => {
		assert.equal(p.parse("Prédikarinn 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Préd 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (isl)", () => {
		const samples = [
			"Prédikarinn 1:1",
			"Eccl 1:1",
			"Préd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (isl)", () => {
		assert.equal(p.parse("Lofsöngur ungmennanna þriggja 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (isl)", () => {
		const samples = [
			"Lofsöngur ungmennanna þriggja 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (isl)", () => {
		assert.equal(p.parse("Ljóðaljóðin 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ljl 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (isl)", () => {
		const samples = [
			"Ljóðaljóðin 1:1",
			"Song 1:1",
			"Ljl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (isl)", () => {
		assert.equal(p.parse("Jeremía 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (isl)", () => {
		const samples = [
			"Jeremía 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (isl)", () => {
		assert.equal(p.parse("Esekíel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Esk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (isl)", () => {
		const samples = [
			"Esekíel 1:1",
			"Ezek 1:1",
			"Esk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (isl)", () => {
		assert.equal(p.parse("Daníel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (isl)", () => {
		const samples = [
			"Daníel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (isl)", () => {
		assert.equal(p.parse("Hósea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hós 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (isl)", () => {
		const samples = [
			"Hósea 1:1",
			"Hos 1:1",
			"Hós 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (isl)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jóel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (isl)", () => {
		const samples = [
			"Joel 1:1",
			"Jóel 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (isl)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (isl)", () => {
		const samples = [
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (isl)", () => {
		assert.equal(p.parse("Óbadía 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ób 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (isl)", () => {
		const samples = [
			"Óbadía 1:1",
			"Obad 1:1",
			"Ób 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (isl)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jónas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jón 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (isl)", () => {
		const samples = [
			"Jonah 1:1",
			"Jónas 1:1",
			"Jón 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (isl)", () => {
		assert.equal(p.parse("Míka 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mík 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (isl)", () => {
		const samples = [
			"Míka 1:1",
			"Mic 1:1",
			"Mík 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (isl)", () => {
		assert.equal(p.parse("Nahúm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (isl)", () => {
		const samples = [
			"Nahúm 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (isl)", () => {
		assert.equal(p.parse("Habakkuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (isl)", () => {
		const samples = [
			"Habakkuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (isl)", () => {
		assert.equal(p.parse("Sefanía 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (isl)", () => {
		const samples = [
			"Sefanía 1:1",
			"Zeph 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (isl)", () => {
		assert.equal(p.parse("Haggaí 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (isl)", () => {
		const samples = [
			"Haggaí 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (isl)", () => {
		assert.equal(p.parse("Sakaría 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (isl)", () => {
		const samples = [
			"Sakaría 1:1",
			"Zech 1:1",
			"Sak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (isl)", () => {
		assert.equal(p.parse("Malakí 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (isl)", () => {
		const samples = [
			"Malakí 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (isl)", () => {
		assert.equal(p.parse("Matteusarguðspjall 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (isl)", () => {
		const samples = [
			"Matteusarguðspjall 1:1",
			"Matt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (isl)", () => {
		assert.equal(p.parse("Markúsarguðspjall 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (isl)", () => {
		const samples = [
			"Markúsarguðspjall 1:1",
			"Mark 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (isl)", () => {
		assert.equal(p.parse("Lúkasarguðspjall 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lúk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (isl)", () => {
		const samples = [
			"Lúkasarguðspjall 1:1",
			"Luke 1:1",
			"Lúk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (isl)", () => {
		assert.equal(p.parse("Fyrsta bréf Jóhannesar hið almenna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Fyrsta bréf Jóhannesar 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Fyrsta Jóhannesarbréf 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jóh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jóh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jóh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jóh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (isl)", () => {
		const samples = [
			"Fyrsta bréf Jóhannesar hið almenna 1:1",
			"Fyrsta bréf Jóhannesar 1:1",
			"Fyrsta Jóhannesarbréf 1:1",
			"1John 1:1",
			"1 Jóh 1:1",
			"1. Jóh 1:1",
			"I Jóh 1:1",
			"I. Jóh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (isl)", () => {
		assert.equal(p.parse("Annað bréf Jóhannesar 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Annað Jóhannesarbréf 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jóh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jóh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jóh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jóh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (isl)", () => {
		const samples = [
			"Annað bréf Jóhannesar 1:1",
			"Annað Jóhannesarbréf 1:1",
			"2John 1:1",
			"2 Jóh 1:1",
			"2. Jóh 1:1",
			"II Jóh 1:1",
			"II. Jóh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (isl)", () => {
		assert.equal(p.parse("Þriðja bréf Jóhannesar 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Þriðja Jóhannesarbréf 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jóh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jóh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jóh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Jóh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (isl)", () => {
		const samples = [
			"Þriðja bréf Jóhannesar 1:1",
			"Þriðja Jóhannesarbréf 1:1",
			"3John 1:1",
			"3 Jóh 1:1",
			"3. Jóh 1:1",
			"III Jóh 1:1",
			"III. Jóh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (isl)", () => {
		assert.equal(p.parse("Jóh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jóhannesarguðspjall 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (isl)", () => {
		const samples = [
			"Jóh 1:1",
			"Jóhannesarguðspjall 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (isl)", () => {
		assert.equal(p.parse("Postulasagan 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Post 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (isl)", () => {
		const samples = [
			"Postulasagan 1:1",
			"Acts 1:1",
			"Post 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (isl)", () => {
		assert.equal(p.parse("Bréf Páls til Rómverja 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rómverjabréfið 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Róm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (isl)", () => {
		const samples = [
			"Bréf Páls til Rómverja 1:1",
			"Rómverjabréfið 1:1",
			"Rom 1:1",
			"Róm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (isl)", () => {
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fyrra bréf Páls til Korintumanna 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fyrra bréf Páls til Korin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fyrra Korintubréf 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (isl)", () => {
		const samples = [
			"1 Kor 1:1",
			"1. Kor 1:1",
			"I Kor 1:1",
			"I. Kor 1:1",
			"Fyrra bréf Páls til Korintumanna 1:1",
			"Fyrra bréf Páls til Korin 1:1",
			"Fyrra Korintubréf 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (isl)", () => {
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Síðara bréf Páls til Korintumanna 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Síðara bréf Páls til Kori 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Síðara Korintubréf 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Síðara Kórintubréf 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (isl)", () => {
		const samples = [
			"2 Kor 1:1",
			"2. Kor 1:1",
			"II Kor 1:1",
			"II. Kor 1:1",
			"Síðara bréf Páls til Korintumanna 1:1",
			"Síðara bréf Páls til Kori 1:1",
			"Síðara Korintubréf 1:1",
			"Síðara Kórintubréf 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (isl)", () => {
		assert.equal(p.parse("Bréf Páls til Galatamanna 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatabréfið 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (isl)", () => {
		const samples = [
			"Bréf Páls til Galatamanna 1:1",
			"Galatabréfið 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (isl)", () => {
		assert.equal(p.parse("Bréf Páls til Efesusmanna 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesusbréfið 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (isl)", () => {
		const samples = [
			"Bréf Páls til Efesusmanna 1:1",
			"Efesusbréfið 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (isl)", () => {
		assert.equal(p.parse("Bréf Páls til Filippímanna 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Bréf Páls til Filippímann 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filippíbréfið 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (isl)", () => {
		const samples = [
			"Bréf Páls til Filippímanna 1:1",
			"Bréf Páls til Filippímann 1:1",
			"Filippíbréfið 1:1",
			"Phil 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (isl)", () => {
		assert.equal(p.parse("Bréf Páls til Kólossumanna 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Bréf Páls til Kólossumann 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kólossubréfið 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kólussubréfið 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kól 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (isl)", () => {
		const samples = [
			"Bréf Páls til Kólossumanna 1:1",
			"Bréf Páls til Kólossumann 1:1",
			"Kólossubréfið 1:1",
			"Kólussubréfið 1:1",
			"Col 1:1",
			"Kól 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (isl)", () => {
		assert.equal(p.parse("1 Þess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Þess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Þess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Þess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fyrra bréf Páls til Þessaloníkumanna 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fyrra bréf Páls til Þessa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fyrra Þessaloníkubréf 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (isl)", () => {
		const samples = [
			"1 Þess 1:1",
			"1. Þess 1:1",
			"I Þess 1:1",
			"I. Þess 1:1",
			"Fyrra bréf Páls til Þessaloníkumanna 1:1",
			"Fyrra bréf Páls til Þessa 1:1",
			"Fyrra Þessaloníkubréf 1:1",
			"1Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (isl)", () => {
		assert.equal(p.parse("2 Þess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Þess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Þess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Þess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Síðara bréf Páls til Þessaloníkumanna 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Síðara bréf Páls til Þess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Síðara Þessaloníkubréf 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (isl)", () => {
		const samples = [
			"2 Þess 1:1",
			"2. Þess 1:1",
			"II Þess 1:1",
			"II. Þess 1:1",
			"Síðara bréf Páls til Þessaloníkumanna 1:1",
			"Síðara bréf Páls til Þess 1:1",
			"Síðara Þessaloníkubréf 1:1",
			"2Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (isl)", () => {
		assert.equal(p.parse("1 Tím 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tím 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tím 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tím 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fyrra bréf Páls til Tímóteusar 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fyrra bréf Páls til Tímót 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fyrra Tímóteusarbréf 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (isl)", () => {
		const samples = [
			"1 Tím 1:1",
			"1. Tím 1:1",
			"I Tím 1:1",
			"I. Tím 1:1",
			"Fyrra bréf Páls til Tímóteusar 1:1",
			"Fyrra bréf Páls til Tímót 1:1",
			"Fyrra Tímóteusarbréf 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (isl)", () => {
		assert.equal(p.parse("2 Tím 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tím 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tím 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tím 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Síðara bréf Páls til Tímóteusar 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Síðara bréf Páls til Tímó 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Síðara Tímóteusarbréf 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (isl)", () => {
		const samples = [
			"2 Tím 1:1",
			"2. Tím 1:1",
			"II Tím 1:1",
			"II. Tím 1:1",
			"Síðara bréf Páls til Tímóteusar 1:1",
			"Síðara bréf Páls til Tímó 1:1",
			"Síðara Tímóteusarbréf 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (isl)", () => {
		assert.equal(p.parse("Bréf Páls til Títusar 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Títusarbréfið 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Títusarbréf 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tít 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (isl)", () => {
		const samples = [
			"Bréf Páls til Títusar 1:1",
			"Títusarbréfið 1:1",
			"Títusarbréf 1:1",
			"Titus 1:1",
			"Tít 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (isl)", () => {
		assert.equal(p.parse("Bréf Páls til Fílemons 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fílemonsbréfið 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fílm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (isl)", () => {
		const samples = [
			"Bréf Páls til Fílemons 1:1",
			"Fílemonsbréfið 1:1",
			"Fílm 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (isl)", () => {
		assert.equal(p.parse("Bréfið til Hebrea 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebreabréfið 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (isl)", () => {
		const samples = [
			"Bréfið til Hebrea 1:1",
			"Hebreabréfið 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (isl)", () => {
		assert.equal(p.parse("Hið almenna bréf Jakobs 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakobsbréfið 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (isl)", () => {
		const samples = [
			"Hið almenna bréf Jakobs 1:1",
			"Jakobsbréfið 1:1",
			"Jak 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (isl)", () => {
		assert.equal(p.parse("1 Pét 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pét 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pét 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pét 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Fyrra almenna bréf Péturs 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Fyrra Pétursbréf 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (isl)", () => {
		const samples = [
			"1 Pét 1:1",
			"1. Pét 1:1",
			"I Pét 1:1",
			"I. Pét 1:1",
			"Fyrra almenna bréf Péturs 1:1",
			"Fyrra Pétursbréf 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (isl)", () => {
		assert.equal(p.parse("2 Pét 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pét 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pét 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pét 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Síðara almenna bréf Péturs 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Síðara Pétursbréf 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (isl)", () => {
		const samples = [
			"2 Pét 1:1",
			"2. Pét 1:1",
			"II Pét 1:1",
			"II. Pét 1:1",
			"Síðara almenna bréf Péturs 1:1",
			"Síðara Pétursbréf 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (isl)", () => {
		assert.equal(p.parse("Hið almenna bréf Júdasar 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Júdasarbréfið 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Júdasarbréf 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Júd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (isl)", () => {
		const samples = [
			"Hið almenna bréf Júdasar 1:1",
			"Júdasarbréfið 1:1",
			"Júdasarbréf 1:1",
			"Jude 1:1",
			"Júd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (isl)", () => {
		assert.equal(p.parse("Tóbítsbók 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (isl)", () => {
		const samples = [
			"Tóbítsbók 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (isl)", () => {
		assert.equal(p.parse("Júdítarbók 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Júdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (isl)", () => {
		const samples = [
			"Júdítarbók 1:1",
			"Júdt 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (isl)", () => {
		assert.equal(p.parse("Barúksbók 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (isl)", () => {
		const samples = [
			"Barúksbók 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (isl)", () => {
		assert.equal(p.parse("Súsanna 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (isl)", () => {
		const samples = [
			"Súsanna 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (isl)", () => {
		assert.equal(p.parse("1 Makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Fyrsta Makkabeabók 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (isl)", () => {
		const samples = [
			"1 Makk 1:1",
			"1. Makk 1:1",
			"I Makk 1:1",
			"I. Makk 1:1",
			"Fyrsta Makkabeabók 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (isl)", () => {
		assert.equal(p.parse("2 Makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Önnur Makkabeabók 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (isl)", () => {
		const samples = [
			"2 Makk 1:1",
			"2. Makk 1:1",
			"II Makk 1:1",
			"II. Makk 1:1",
			"Önnur Makkabeabók 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (isl)", () => {
		assert.equal(p.parse("3 Makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Þriðja Makkabeabók 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (isl)", () => {
		const samples = [
			"3 Makk 1:1",
			"3. Makk 1:1",
			"III Makk 1:1",
			"III. Makk 1:1",
			"Þriðja Makkabeabók 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (isl)", () => {
		assert.equal(p.parse("4 Makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Fjórða Makkabeabók 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (isl)", () => {
		const samples = [
			"4 Makk 1:1",
			"4. Makk 1:1",
			"IV Makk 1:1",
			"IV. Makk 1:1",
			"Fjórða Makkabeabók 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (isl)", () => {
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
describe("Parser helper should handle chapters (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (isl)", () => {
		assert.equal(p.parse("Titus 1:1, kafli 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kafli 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kafla 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kafla 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapítuli 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapítuli 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (isl)", () => {
		assert.equal(p.parse("Exod 1:1 vers 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vers 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (isl)", () => {
		assert.equal(p.parse("Exod 1:1 og 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 og 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (isl)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (isl)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (isl)", () => {
		assert.deepEqual(p.parse("Lev 1 (B20)").osis_and_translations(), [["Lev.1","B20"]]);
	});
});
describe("Parser helper should handle book ranges (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (isl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Fyrsta bréf Jóhannesar hið almenna - Þriðja bréf Jóhannesar").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Fyrsta bréf Jóhannesar hið almenna – Þriðja bréf Jóhannesar").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Fyrsta bréf Jóhannesar hið almenna — Þriðja bréf Jóhannesar").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (isl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (isl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
