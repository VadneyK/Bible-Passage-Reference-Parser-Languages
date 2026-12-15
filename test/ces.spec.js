import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ces.js";

describe("Localized book Gen (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ces)", () => {
		assert.equal(p.parse("První kniha Mojžíšova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("První Mojžíšova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("První. kniha Mojžíšova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("První. Mojžíšova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 kniha Mojžíšova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mojžíšova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. kniha Mojžíšova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mojžíšova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I kniha Mojžíšova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Mojžíšova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. kniha Mojžíšova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. Mojžíšova 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gn 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ces)", () => {
		const samples = [
			"První kniha Mojžíšova 1:1",
			"První Mojžíšova 1:1",
			"První. kniha Mojžíšova 1:1",
			"První. Mojžíšova 1:1",
			"1 kniha Mojžíšova 1:1",
			"1 Mojžíšova 1:1",
			"1. kniha Mojžíšova 1:1",
			"1. Mojžíšova 1:1",
			"I kniha Mojžíšova 1:1",
			"I Mojžíšova 1:1",
			"I. kniha Mojžíšova 1:1",
			"I. Mojžíšova 1:1",
			"Genesis 1:1",
			"Gen 1:1",
			"Gn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ces)", () => {
		assert.equal(p.parse("Druhá kniha Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhá Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhá. kniha Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhá. Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhý kniha Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhý Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhý. kniha Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Druhý. Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 kniha Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. kniha Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II kniha Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. kniha Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. Mojžíšova 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ex 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ces)", () => {
		const samples = [
			"Druhá kniha Mojžíšova 1:1",
			"Druhá Mojžíšova 1:1",
			"Druhá. kniha Mojžíšova 1:1",
			"Druhá. Mojžíšova 1:1",
			"Druhý kniha Mojžíšova 1:1",
			"Druhý Mojžíšova 1:1",
			"Druhý. kniha Mojžíšova 1:1",
			"Druhý. Mojžíšova 1:1",
			"2 kniha Mojžíšova 1:1",
			"2 Mojžíšova 1:1",
			"2. kniha Mojžíšova 1:1",
			"2. Mojžíšova 1:1",
			"II kniha Mojžíšova 1:1",
			"II Mojžíšova 1:1",
			"II. kniha Mojžíšova 1:1",
			"II. Mojžíšova 1:1",
			"Exodus 1:1",
			"Exod 1:1",
			"Ex 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ces)", () => {
		assert.equal(p.parse("Třetí kniha Mojžíšova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Třetí Mojžíšova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Třetí. kniha Mojžíšova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Třetí. Mojžíšova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 kniha Mojžíšova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mojžíšova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. kniha Mojžíšova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mojžíšova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III kniha Mojžíšova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Mojžíšova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. kniha Mojžíšova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. Mojžíšova 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leviticusi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leviticus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levitikus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ces)", () => {
		const samples = [
			"Třetí kniha Mojžíšova 1:1",
			"Třetí Mojžíšova 1:1",
			"Třetí. kniha Mojžíšova 1:1",
			"Třetí. Mojžíšova 1:1",
			"3 kniha Mojžíšova 1:1",
			"3 Mojžíšova 1:1",
			"3. kniha Mojžíšova 1:1",
			"3. Mojžíšova 1:1",
			"III kniha Mojžíšova 1:1",
			"III Mojžíšova 1:1",
			"III. kniha Mojžíšova 1:1",
			"III. Mojžíšova 1:1",
			"Leviticusi 1:1",
			"Leviticus 1:1",
			"Levitikus 1:1",
			"Lev 1:1",
			"Lv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ces)", () => {
		assert.equal(p.parse("Čtvrtá kniha Mojžíšova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Čtvrtá Mojžíšova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Čtvrtá. kniha Mojžíšova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Čtvrtá. Mojžíšova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 kniha Mojžíšova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mojžíšova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. kniha Mojžíšova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mojžíšova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV kniha Mojžíšova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Mojžíšova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. kniha Mojžíšova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. Mojžíšova 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nm 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nu 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ces)", () => {
		const samples = [
			"Čtvrtá kniha Mojžíšova 1:1",
			"Čtvrtá Mojžíšova 1:1",
			"Čtvrtá. kniha Mojžíšova 1:1",
			"Čtvrtá. Mojžíšova 1:1",
			"4 kniha Mojžíšova 1:1",
			"4 Mojžíšova 1:1",
			"4. kniha Mojžíšova 1:1",
			"4. Mojžíšova 1:1",
			"IV kniha Mojžíšova 1:1",
			"IV Mojžíšova 1:1",
			"IV. kniha Mojžíšova 1:1",
			"IV. Mojžíšova 1:1",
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
describe("Localized book Deut (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ces)", () => {
		assert.equal(p.parse("Pátá kniha Mojžíšova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Pátá Mojžíšova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Pátá. kniha Mojžíšova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Pátá. Mojžíšova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 kniha Mojžíšova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mojžíšova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. kniha Mojžíšova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mojžíšova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V kniha Mojžíšova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V Mojžíšova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V. kniha Mojžíšova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V. Mojžíšova 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronomium 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dt 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ces)", () => {
		const samples = [
			"Pátá kniha Mojžíšova 1:1",
			"Pátá Mojžíšova 1:1",
			"Pátá. kniha Mojžíšova 1:1",
			"Pátá. Mojžíšova 1:1",
			"5 kniha Mojžíšova 1:1",
			"5 Mojžíšova 1:1",
			"5. kniha Mojžíšova 1:1",
			"5. Mojžíšova 1:1",
			"V kniha Mojžíšova 1:1",
			"V Mojžíšova 1:1",
			"V. kniha Mojžíšova 1:1",
			"V. Mojžíšova 1:1",
			"Deuteronomium 1:1",
			"Deut 1:1",
			"Dt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (ces)", () => {
		assert.equal(p.parse("Bél a drak 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bél 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (ces)", () => {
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
describe("Localized book Sir (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (ces)", () => {
		assert.equal(p.parse("Kniha Sírachovcova 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ecclesiasticus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sírachovec 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sír 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (ces)", () => {
		const samples = [
			"Kniha Sírachovcova 1:1",
			"Ecclesiasticus 1:1",
			"Sírachovec 1:1",
			"Sir 1:1",
			"Sír 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (ces)", () => {
		assert.equal(p.parse("Moudrost Šalomounova 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Kniha Moudrosti 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Kniha moudrostí 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Moudrost 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Mdr 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (ces)", () => {
		const samples = [
			"Moudrost Šalomounova 1:1",
			"Kniha Moudrosti 1:1",
			"Kniha moudrostí 1:1",
			"Moudrost 1:1",
			"Mdr 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ces)", () => {
		assert.equal(p.parse("Pláč Jeremiášův 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Pláč Jeremjášův 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kniha nářků 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Pláč 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Pl 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ces)", () => {
		const samples = [
			"Pláč Jeremiášův 1:1",
			"Pláč Jeremjášův 1:1",
			"Kniha nářků 1:1",
			"Pláč 1:1",
			"Lam 1:1",
			"Pl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (ces)", () => {
		assert.equal(p.parse("List Jeremjášův 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (ces)", () => {
		const samples = [
			"List Jeremjášův 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ces)", () => {
		assert.equal(p.parse("Zjeveni svatého Jana 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zjevení Janovo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kniha Zjevení 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apokalypsa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zjevení 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zj 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ces)", () => {
		const samples = [
			"Zjeveni svatého Jana 1:1",
			"Zjevení Janovo 1:1",
			"Kniha Zjevení 1:1",
			"Apokalypsa 1:1",
			"Zjevení 1:1",
			"Rev 1:1",
			"Zj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (ces)", () => {
		assert.equal(p.parse("Modlitbu Manasse 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (ces)", () => {
		const samples = [
			"Modlitbu Manasse 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ces)", () => {
		assert.equal(p.parse("Jozue 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joz 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ces)", () => {
		const samples = [
			"Jozue 1:1",
			"Josh 1:1",
			"Joz 1:1",
			"Jz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ces)", () => {
		assert.equal(p.parse("Soudců 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Sdc 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Sd 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ces)", () => {
		const samples = [
			"Soudců 1:1",
			"Judg 1:1",
			"Sdc 1:1",
			"Sd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ces)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rút 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rt 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ces)", () => {
		const samples = [
			"Ruth 1:1",
			"Rút 1:1",
			"Rt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (ces)", () => {
		assert.equal(p.parse("1 Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("První Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("První. Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ezdráš 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ezdráš 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (ces)", () => {
		const samples = [
			"1 Ezdráš 1:1",
			"1Esd 1:1",
			"První Ezdráš 1:1",
			"První. Ezdráš 1:1",
			"1. Ezdráš 1:1",
			"I Ezdráš 1:1",
			"I. Ezdráš 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (ces)", () => {
		assert.equal(p.parse("2 Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhá Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhá. Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhý Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Druhý. Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ezdráš 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ezdráš 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (ces)", () => {
		const samples = [
			"2 Ezdráš 1:1",
			"2Esd 1:1",
			"Druhá Ezdráš 1:1",
			"Druhá. Ezdráš 1:1",
			"Druhý Ezdráš 1:1",
			"Druhý. Ezdráš 1:1",
			"2. Ezdráš 1:1",
			"II Ezdráš 1:1",
			"II. Ezdráš 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ces)", () => {
		assert.equal(p.parse("Ezdráš 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ces)", () => {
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
describe("Localized book Isa (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ces)", () => {
		assert.equal(p.parse("Izaiáš 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Izajáš 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iz 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ces)", () => {
		const samples = [
			"Izaiáš 1:1",
			"Izajáš 1:1",
			"Isa 1:1",
			"Is 1:1",
			"Iz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ces)", () => {
		assert.equal(p.parse("První kniha Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("První Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("První Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("První Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("První S 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("První. kniha Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("První. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("První. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("První. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("První. S 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 kniha Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 S 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. kniha Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. S 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I kniha Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I S 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. kniha Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuelova 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. S 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ces)", () => {
		const samples = [
			"První kniha Samuelova 1:1",
			"První Samuelova 1:1",
			"První Samuel 1:1",
			"První Sam 1:1",
			"První S 1:1",
			"První. kniha Samuelova 1:1",
			"První. Samuelova 1:1",
			"První. Samuel 1:1",
			"První. Sam 1:1",
			"První. S 1:1",
			"1 kniha Samuelova 1:1",
			"1 Samuelova 1:1",
			"1 Samuel 1:1",
			"1 Sam 1:1",
			"1 S 1:1",
			"1. kniha Samuelova 1:1",
			"1. Samuelova 1:1",
			"1. Samuel 1:1",
			"1. Sam 1:1",
			"1. S 1:1",
			"I kniha Samuelova 1:1",
			"I Samuelova 1:1",
			"I Samuel 1:1",
			"I Sam 1:1",
			"I S 1:1",
			"I. kniha Samuelova 1:1",
			"I. Samuelova 1:1",
			"I. Samuel 1:1",
			"I. Sam 1:1",
			"I. S 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ces)", () => {
		assert.equal(p.parse("Druhá kniha Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhá Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhá Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhá Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhá S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhá. kniha Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhá. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhá. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhá. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhá. S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý kniha Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý. kniha Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Druhý. S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 kniha Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. kniha Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II kniha Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. kniha Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuelova 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ces)", () => {
		const samples = [
			"Druhá kniha Samuelova 1:1",
			"Druhá Samuelova 1:1",
			"Druhá Samuel 1:1",
			"Druhá Sam 1:1",
			"Druhá S 1:1",
			"Druhá. kniha Samuelova 1:1",
			"Druhá. Samuelova 1:1",
			"Druhá. Samuel 1:1",
			"Druhá. Sam 1:1",
			"Druhá. S 1:1",
			"Druhý kniha Samuelova 1:1",
			"Druhý Samuelova 1:1",
			"Druhý Samuel 1:1",
			"Druhý Sam 1:1",
			"Druhý S 1:1",
			"Druhý. kniha Samuelova 1:1",
			"Druhý. Samuelova 1:1",
			"Druhý. Samuel 1:1",
			"Druhý. Sam 1:1",
			"Druhý. S 1:1",
			"2 kniha Samuelova 1:1",
			"2 Samuelova 1:1",
			"2 Samuel 1:1",
			"2 Sam 1:1",
			"2 S 1:1",
			"2. kniha Samuelova 1:1",
			"2. Samuelova 1:1",
			"2. Samuel 1:1",
			"2. Sam 1:1",
			"2. S 1:1",
			"II kniha Samuelova 1:1",
			"II Samuelova 1:1",
			"II Samuel 1:1",
			"II Sam 1:1",
			"II S 1:1",
			"II. kniha Samuelova 1:1",
			"II. Samuelova 1:1",
			"II. Samuel 1:1",
			"II. Sam 1:1",
			"II. S 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ces)", () => {
		assert.equal(p.parse("První kniha královská 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("První Královská 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("První Král 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("První Kr 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("První. kniha královská 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("První. Královská 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("První. Král 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("První. Kr 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 kniha královská 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Královská 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Král 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kr 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. kniha královská 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Královská 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Král 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kr 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I kniha královská 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Královská 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Král 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Kr 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. kniha královská 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Královská 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Král 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Kr 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ces)", () => {
		const samples = [
			"První kniha královská 1:1",
			"První Královská 1:1",
			"První Král 1:1",
			"První Kr 1:1",
			"První. kniha královská 1:1",
			"První. Královská 1:1",
			"První. Král 1:1",
			"První. Kr 1:1",
			"1 kniha královská 1:1",
			"1 Královská 1:1",
			"1 Král 1:1",
			"1 Kr 1:1",
			"1. kniha královská 1:1",
			"1. Královská 1:1",
			"1. Král 1:1",
			"1. Kr 1:1",
			"I kniha královská 1:1",
			"I Královská 1:1",
			"I Král 1:1",
			"I Kr 1:1",
			"I. kniha královská 1:1",
			"I. Královská 1:1",
			"I. Král 1:1",
			"I. Kr 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ces)", () => {
		assert.equal(p.parse("Druhá kniha královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhá Královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhá Král 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhá Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhá. kniha královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhá. Královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhá. Král 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhá. Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhý kniha královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhý Královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhý Král 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhý Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhý. kniha královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhý. Královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhý. Král 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Druhý. Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 kniha královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Král 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. kniha královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Král 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II kniha královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Král 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. kniha královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Královská 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Král 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ces)", () => {
		const samples = [
			"Druhá kniha královská 1:1",
			"Druhá Královská 1:1",
			"Druhá Král 1:1",
			"Druhá Kr 1:1",
			"Druhá. kniha královská 1:1",
			"Druhá. Královská 1:1",
			"Druhá. Král 1:1",
			"Druhá. Kr 1:1",
			"Druhý kniha královská 1:1",
			"Druhý Královská 1:1",
			"Druhý Král 1:1",
			"Druhý Kr 1:1",
			"Druhý. kniha královská 1:1",
			"Druhý. Královská 1:1",
			"Druhý. Král 1:1",
			"Druhý. Kr 1:1",
			"2 kniha královská 1:1",
			"2 Královská 1:1",
			"2 Král 1:1",
			"2 Kr 1:1",
			"2. kniha královská 1:1",
			"2. Královská 1:1",
			"2. Král 1:1",
			"2. Kr 1:1",
			"II kniha královská 1:1",
			"II Královská 1:1",
			"II Král 1:1",
			"II Kr 1:1",
			"II. kniha královská 1:1",
			"II. Královská 1:1",
			"II. Král 1:1",
			"II. Kr 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ces)", () => {
		assert.equal(p.parse("První Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První kniha kronik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První Letopisu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První Letopisů 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První Kronik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První Pa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První. Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První. kniha kronik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První. Letopisu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První. Letopisů 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První. Kronik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První. Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("První. Pa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 kniha kronik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Letopisu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Letopisů 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kronik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Pa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. kniha kronik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Letopisu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Letopisů 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Pa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I kniha kronik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Letopisu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Letopisů 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kronik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Pa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Paralipomenon 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. kniha kronik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Letopisu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Letopisů 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kronik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Pa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ces)", () => {
		const samples = [
			"První Paralipomenon 1:1",
			"První kniha kronik 1:1",
			"První Letopisu 1:1",
			"První Letopisů 1:1",
			"První Kronik 1:1",
			"První Kron 1:1",
			"První Pa 1:1",
			"První. Paralipomenon 1:1",
			"První. kniha kronik 1:1",
			"První. Letopisu 1:1",
			"První. Letopisů 1:1",
			"První. Kronik 1:1",
			"První. Kron 1:1",
			"První. Pa 1:1",
			"1 Paralipomenon 1:1",
			"1 kniha kronik 1:1",
			"1 Letopisu 1:1",
			"1 Letopisů 1:1",
			"1 Kronik 1:1",
			"1 Kron 1:1",
			"1 Pa 1:1",
			"1. Paralipomenon 1:1",
			"1. kniha kronik 1:1",
			"1. Letopisu 1:1",
			"1. Letopisů 1:1",
			"1. Kronik 1:1",
			"1. Kron 1:1",
			"1. Pa 1:1",
			"I Paralipomenon 1:1",
			"I kniha kronik 1:1",
			"I Letopisu 1:1",
			"I Letopisů 1:1",
			"I Kronik 1:1",
			"I Kron 1:1",
			"I Pa 1:1",
			"I. Paralipomenon 1:1",
			"I. kniha kronik 1:1",
			"I. Letopisu 1:1",
			"I. Letopisů 1:1",
			"I. Kronik 1:1",
			"I. Kron 1:1",
			"I. Pa 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ces)", () => {
		assert.equal(p.parse("Druhá Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá kniha kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá Letopisu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá Letopisů 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá Kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá Pa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá. Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá. kniha kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá. Letopisu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá. Letopisů 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá. Kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá. Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhá. Pa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý kniha kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý Letopisu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý Letopisů 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý Kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý Pa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý. Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý. kniha kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý. Letopisu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý. Letopisů 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý. Kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý. Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Druhý. Pa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 kniha kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Letopisu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Letopisů 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Pa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. kniha kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Letopisu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Letopisů 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Pa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II kniha kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Letopisu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Letopisů 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Pa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Paralipomenon 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. kniha kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Letopisu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Letopisů 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kronik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Pa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ces)", () => {
		const samples = [
			"Druhá Paralipomenon 1:1",
			"Druhá kniha kronik 1:1",
			"Druhá Letopisu 1:1",
			"Druhá Letopisů 1:1",
			"Druhá Kronik 1:1",
			"Druhá Kron 1:1",
			"Druhá Pa 1:1",
			"Druhá. Paralipomenon 1:1",
			"Druhá. kniha kronik 1:1",
			"Druhá. Letopisu 1:1",
			"Druhá. Letopisů 1:1",
			"Druhá. Kronik 1:1",
			"Druhá. Kron 1:1",
			"Druhá. Pa 1:1",
			"Druhý Paralipomenon 1:1",
			"Druhý kniha kronik 1:1",
			"Druhý Letopisu 1:1",
			"Druhý Letopisů 1:1",
			"Druhý Kronik 1:1",
			"Druhý Kron 1:1",
			"Druhý Pa 1:1",
			"Druhý. Paralipomenon 1:1",
			"Druhý. kniha kronik 1:1",
			"Druhý. Letopisu 1:1",
			"Druhý. Letopisů 1:1",
			"Druhý. Kronik 1:1",
			"Druhý. Kron 1:1",
			"Druhý. Pa 1:1",
			"2 Paralipomenon 1:1",
			"2 kniha kronik 1:1",
			"2 Letopisu 1:1",
			"2 Letopisů 1:1",
			"2 Kronik 1:1",
			"2 Kron 1:1",
			"2 Pa 1:1",
			"2. Paralipomenon 1:1",
			"2. kniha kronik 1:1",
			"2. Letopisu 1:1",
			"2. Letopisů 1:1",
			"2. Kronik 1:1",
			"2. Kron 1:1",
			"2. Pa 1:1",
			"II Paralipomenon 1:1",
			"II kniha kronik 1:1",
			"II Letopisu 1:1",
			"II Letopisů 1:1",
			"II Kronik 1:1",
			"II Kron 1:1",
			"II Pa 1:1",
			"II. Paralipomenon 1:1",
			"II. kniha kronik 1:1",
			"II. Letopisu 1:1",
			"II. Letopisů 1:1",
			"II. Kronik 1:1",
			"II. Kron 1:1",
			"II. Pa 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ces)", () => {
		assert.equal(p.parse("Nehemiáš 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemjáš 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ces)", () => {
		const samples = [
			"Nehemiáš 1:1",
			"Nehemjáš 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (ces)", () => {
		assert.equal(p.parse("Ester (řecké dodatky) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester (řecké části) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester řecké dodatky 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester řecké části 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (ces)", () => {
		const samples = [
			"Ester (řecké dodatky) 1:1",
			"Ester (řecké části) 1:1",
			"Ester řecké dodatky 1:1",
			"Ester řecké části 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ces)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ces)", () => {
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
describe("Localized book Job (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ces)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jób 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jb 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ces)", () => {
		const samples = [
			"Job 1:1",
			"Jób 1:1",
			"Jb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ces)", () => {
		assert.equal(p.parse("Kniha žalmů 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Žalmy 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Žalm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Žl 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ž 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ces)", () => {
		const samples = [
			"Kniha žalmů 1:1",
			"Žalmy 1:1",
			"Žalm 1:1",
			"Ps 1:1",
			"Žl 1:1",
			"Ž 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (ces)", () => {
		assert.equal(p.parse("Azarjášova modlitba 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (ces)", () => {
		const samples = [
			"Azarjášova modlitba 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ces)", () => {
		assert.equal(p.parse("Přísloví Šalomounova 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Přísloví 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Přís 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Př 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ces)", () => {
		const samples = [
			"Přísloví Šalomounova 1:1",
			"Přísloví 1:1",
			"Prov 1:1",
			"Přís 1:1",
			"Př 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ces)", () => {
		assert.equal(p.parse("Kazatel 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kohelet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kaz 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ces)", () => {
		const samples = [
			"Kazatel 1:1",
			"Kohelet 1:1",
			"Eccl 1:1",
			"Kaz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (ces)", () => {
		assert.equal(p.parse("Píseň mládenců v hořící peci 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Tři muži v rozpálené peci 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (ces)", () => {
		const samples = [
			"Píseň mládenců v hořící peci 1:1",
			"Tři muži v rozpálené peci 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ces)", () => {
		assert.equal(p.parse("Píseň Šalamounova 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Píseň písní 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Píseň 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Pís 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ces)", () => {
		const samples = [
			"Píseň Šalamounova 1:1",
			"Píseň písní 1:1",
			"Píseň 1:1",
			"Song 1:1",
			"Pís 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ces)", () => {
		assert.equal(p.parse("Jeremiáš 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremjáš 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jr 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ces)", () => {
		const samples = [
			"Jeremiáš 1:1",
			"Jeremjáš 1:1",
			"Jer 1:1",
			"Jr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ces)", () => {
		assert.equal(p.parse("Ezechiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ces)", () => {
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
describe("Localized book Dan (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ces)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Da 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ces)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
			"Da 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ces)", () => {
		assert.equal(p.parse("Ozeáš 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oz 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ces)", () => {
		const samples = [
			"Ozeáš 1:1",
			"Hos 1:1",
			"Oz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ces)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jóel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jo 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ces)", () => {
		const samples = [
			"Joel 1:1",
			"Jóel 1:1",
			"Jl 1:1",
			"Jo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ces)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ámos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ces)", () => {
		const samples = [
			"Amos 1:1",
			"Ámos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ces)", () => {
		assert.equal(p.parse("Abdijáš 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadjáš 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdiáš 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadjá 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ces)", () => {
		const samples = [
			"Abdijáš 1:1",
			"Obadjáš 1:1",
			"Abdiáš 1:1",
			"Obadjá 1:1",
			"Obad 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ces)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonáš 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ces)", () => {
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
describe("Localized book Mic (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ces)", () => {
		assert.equal(p.parse("Michaáš 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Micheáš 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mich 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ces)", () => {
		const samples = [
			"Michaáš 1:1",
			"Micheáš 1:1",
			"Mich 1:1",
			"Mic 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ces)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Na 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ces)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
			"Na 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ces)", () => {
		assert.equal(p.parse("Abakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ces)", () => {
		const samples = [
			"Abakuk 1:1",
			"Abk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ces)", () => {
		assert.equal(p.parse("Sofoniáš 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofonjáš 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sf 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ces)", () => {
		const samples = [
			"Sofoniáš 1:1",
			"Sofonjáš 1:1",
			"Zeph 1:1",
			"Sof 1:1",
			"Sf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ces)", () => {
		assert.equal(p.parse("Aggeus 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ageus 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ces)", () => {
		const samples = [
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
describe("Localized book Zech (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ces)", () => {
		assert.equal(p.parse("Zachariáš 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zacharjáš 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zach 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Za 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ces)", () => {
		const samples = [
			"Zachariáš 1:1",
			"Zacharjáš 1:1",
			"Zach 1:1",
			"Zech 1:1",
			"Za 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ces)", () => {
		assert.equal(p.parse("Malachiáš 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ces)", () => {
		const samples = [
			"Malachiáš 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ces)", () => {
		assert.equal(p.parse("Evangelium podle Matouše 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matoušovo evangelium 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matouš 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ces)", () => {
		const samples = [
			"Evangelium podle Matouše 1:1",
			"Matoušovo evangelium 1:1",
			"Matouš 1:1",
			"Matt 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ces)", () => {
		assert.equal(p.parse("Evangelium podle Marka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markovo evangelium 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marek 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ces)", () => {
		const samples = [
			"Evangelium podle Marka 1:1",
			"Markovo evangelium 1:1",
			"Marek 1:1",
			"Mark 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ces)", () => {
		assert.equal(p.parse("Evangelium podle Lukáše 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukášovo evangelium 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukáš 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("L 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ces)", () => {
		const samples = [
			"Evangelium podle Lukáše 1:1",
			"Lukášovo evangelium 1:1",
			"Lukáš 1:1",
			"Luke 1:1",
			"Lk 1:1",
			"L 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ces)", () => {
		assert.equal(p.parse("První list Janův 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("První Janova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("První Janův 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("První. list Janův 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("První. Janova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("První. Janův 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 list Janův 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Janova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Janův 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. list Janův 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Janova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Janův 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I list Janův 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Janova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Janův 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. list Janův 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Janova 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Janův 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 J 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("První Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("První J 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("První. Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("První. J 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. J 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I J 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. J 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ces)", () => {
		const samples = [
			"První list Janův 1:1",
			"První Janova 1:1",
			"První Janův 1:1",
			"První. list Janův 1:1",
			"První. Janova 1:1",
			"První. Janův 1:1",
			"1 list Janův 1:1",
			"1 Janova 1:1",
			"1 Janův 1:1",
			"1. list Janův 1:1",
			"1. Janova 1:1",
			"1. Janův 1:1",
			"I list Janův 1:1",
			"I Janova 1:1",
			"I Janův 1:1",
			"I. list Janův 1:1",
			"I. Janova 1:1",
			"I. Janův 1:1",
			"1John 1:1",
			"1 Jan 1:1",
			"1 J 1:1",
			"První Jan 1:1",
			"První J 1:1",
			"První. Jan 1:1",
			"První. J 1:1",
			"1. Jan 1:1",
			"1. J 1:1",
			"I Jan 1:1",
			"I J 1:1",
			"I. Jan 1:1",
			"I. J 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ces)", () => {
		assert.equal(p.parse("Druhá list Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá Janova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá. list Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá. Janova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá. Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý list Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý Janova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý. list Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý. Janova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý. Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 list Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Janova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. list Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Janova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II list Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Janova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. list Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Janova 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Janův 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 J 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá J 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá. Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhá. J 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý J 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý. Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Druhý. J 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. J 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II J 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. J 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ces)", () => {
		const samples = [
			"Druhá list Janův 1:1",
			"Druhá Janova 1:1",
			"Druhá Janův 1:1",
			"Druhá. list Janův 1:1",
			"Druhá. Janova 1:1",
			"Druhá. Janův 1:1",
			"Druhý list Janův 1:1",
			"Druhý Janova 1:1",
			"Druhý Janův 1:1",
			"Druhý. list Janův 1:1",
			"Druhý. Janova 1:1",
			"Druhý. Janův 1:1",
			"2 list Janův 1:1",
			"2 Janova 1:1",
			"2 Janův 1:1",
			"2. list Janův 1:1",
			"2. Janova 1:1",
			"2. Janův 1:1",
			"II list Janův 1:1",
			"II Janova 1:1",
			"II Janův 1:1",
			"II. list Janův 1:1",
			"II. Janova 1:1",
			"II. Janův 1:1",
			"2John 1:1",
			"2 Jan 1:1",
			"2 J 1:1",
			"Druhá Jan 1:1",
			"Druhá J 1:1",
			"Druhá. Jan 1:1",
			"Druhá. J 1:1",
			"Druhý Jan 1:1",
			"Druhý J 1:1",
			"Druhý. Jan 1:1",
			"Druhý. J 1:1",
			"2. Jan 1:1",
			"2. J 1:1",
			"II Jan 1:1",
			"II J 1:1",
			"II. Jan 1:1",
			"II. J 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ces)", () => {
		assert.equal(p.parse("Třetí list Janův 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Třetí Janova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Třetí Janův 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Třetí. list Janův 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Třetí. Janova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Třetí. Janův 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 list Janův 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Janova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Janův 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. list Janův 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Janova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Janův 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III list Janův 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Janova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Janův 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. list Janův 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Janova 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Janův 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 J 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Třetí Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Třetí J 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Třetí. Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Třetí. J 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. J 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III J 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. J 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ces)", () => {
		const samples = [
			"Třetí list Janův 1:1",
			"Třetí Janova 1:1",
			"Třetí Janův 1:1",
			"Třetí. list Janův 1:1",
			"Třetí. Janova 1:1",
			"Třetí. Janův 1:1",
			"3 list Janův 1:1",
			"3 Janova 1:1",
			"3 Janův 1:1",
			"3. list Janův 1:1",
			"3. Janova 1:1",
			"3. Janův 1:1",
			"III list Janův 1:1",
			"III Janova 1:1",
			"III Janův 1:1",
			"III. list Janův 1:1",
			"III. Janova 1:1",
			"III. Janův 1:1",
			"3John 1:1",
			"3 Jan 1:1",
			"3 J 1:1",
			"Třetí Jan 1:1",
			"Třetí J 1:1",
			"Třetí. Jan 1:1",
			"Třetí. J 1:1",
			"3. Jan 1:1",
			"3. J 1:1",
			"III Jan 1:1",
			"III J 1:1",
			"III. Jan 1:1",
			"III. J 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ces)", () => {
		assert.equal(p.parse("Jan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("J 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Evangelium podle Jana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Janovo evangelium 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ces)", () => {
		const samples = [
			"Jan 1:1",
			"J 1:1",
			"Evangelium podle Jana 1:1",
			"Janovo evangelium 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ces)", () => {
		assert.equal(p.parse("Skutky apoštolské 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Skutky apoštolü 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Skutky apoštolů 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Skutky 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Sk 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ces)", () => {
		const samples = [
			"Skutky apoštolské 1:1",
			"Skutky apoštolü 1:1",
			"Skutky apoštolů 1:1",
			"Skutky 1:1",
			"Acts 1:1",
			"Sk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ces)", () => {
		assert.equal(p.parse("List Římanům 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Římanům 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Řím 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ř 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ces)", () => {
		const samples = [
			"List Římanům 1:1",
			"Římanům 1:1",
			"Rom 1:1",
			"Řím 1:1",
			"Ř 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ces)", () => {
		assert.equal(p.parse("První list Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("První list Korinským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("První Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("První K 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("První. list Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("První. list Korinským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("První. Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("První. K 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 list Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 list Korinským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 K 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. list Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. list Korinským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. K 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I list Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I list Korinským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I K 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. list Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. list Korinským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korintským 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. K 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("První Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("První. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ces)", () => {
		const samples = [
			"První list Korintským 1:1",
			"První list Korinským 1:1",
			"První Korintským 1:1",
			"První K 1:1",
			"První. list Korintským 1:1",
			"První. list Korinským 1:1",
			"První. Korintským 1:1",
			"První. K 1:1",
			"1 list Korintským 1:1",
			"1 list Korinským 1:1",
			"1 Korintským 1:1",
			"1 K 1:1",
			"1. list Korintským 1:1",
			"1. list Korinským 1:1",
			"1. Korintským 1:1",
			"1. K 1:1",
			"I list Korintským 1:1",
			"I list Korinským 1:1",
			"I Korintským 1:1",
			"I K 1:1",
			"I. list Korintským 1:1",
			"I. list Korinským 1:1",
			"I. Korintským 1:1",
			"I. K 1:1",
			"První Kor 1:1",
			"První. Kor 1:1",
			"1 Kor 1:1",
			"1. Kor 1:1",
			"I Kor 1:1",
			"I. Kor 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ces)", () => {
		assert.equal(p.parse("Druhá list Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá list Korinským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá K 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá. list Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá. list Korinským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá. Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhá. K 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý list Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý list Korinským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý K 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý. list Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý. list Korinským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý. Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Druhý. K 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 list Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 list Korinským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 K 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. list Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. list Korinským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. K 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II list Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II list Korinským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II K 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. list Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. list Korinským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korintským 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. K 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ces)", () => {
		const samples = [
			"Druhá list Korintským 1:1",
			"Druhá list Korinským 1:1",
			"Druhá Korintským 1:1",
			"Druhá K 1:1",
			"Druhá. list Korintským 1:1",
			"Druhá. list Korinským 1:1",
			"Druhá. Korintským 1:1",
			"Druhá. K 1:1",
			"Druhý list Korintským 1:1",
			"Druhý list Korinským 1:1",
			"Druhý Korintským 1:1",
			"Druhý K 1:1",
			"Druhý. list Korintským 1:1",
			"Druhý. list Korinským 1:1",
			"Druhý. Korintským 1:1",
			"Druhý. K 1:1",
			"2 list Korintským 1:1",
			"2 list Korinským 1:1",
			"2 Korintským 1:1",
			"2 K 1:1",
			"2. list Korintským 1:1",
			"2. list Korinským 1:1",
			"2. Korintským 1:1",
			"2. K 1:1",
			"II list Korintským 1:1",
			"II list Korinským 1:1",
			"II Korintským 1:1",
			"II K 1:1",
			"II. list Korintským 1:1",
			"II. list Korinským 1:1",
			"II. Korintským 1:1",
			"II. K 1:1",
			"2 Kor 1:1",
			"2Cor 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ces)", () => {
		assert.equal(p.parse("List Galatským 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatským 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ces)", () => {
		const samples = [
			"List Galatským 1:1",
			"Galatským 1:1",
			"Gal 1:1",
			"Ga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ces)", () => {
		assert.equal(p.parse("List Efezanům 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("List Efezským 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("List Efézským 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efezským 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeským 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ces)", () => {
		const samples = [
			"List Efezanům 1:1",
			"List Efezským 1:1",
			"List Efézským 1:1",
			"Efezským 1:1",
			"Efeským 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ces)", () => {
		assert.equal(p.parse("List Filipským 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipenským 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipským 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ces)", () => {
		const samples = [
			"List Filipským 1:1",
			"Filipenským 1:1",
			"Filipským 1:1",
			"Phil 1:1",
			"Flp 1:1",
			"Fp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ces)", () => {
		assert.equal(p.parse("List Kolosanům 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("List Koloským 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolossenským 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosenským 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosanům 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Koloským 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ko 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ces)", () => {
		const samples = [
			"List Kolosanům 1:1",
			"List Koloským 1:1",
			"Kolossenským 1:1",
			"Kolosenským 1:1",
			"Kolosanům 1:1",
			"Koloským 1:1",
			"Col 1:1",
			"Kol 1:1",
			"Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ces)", () => {
		assert.equal(p.parse("První list Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První Tessalonicenským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První list Soluňským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První Soluňským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První Sol 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První. list Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První. Tessalonicenským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První. list Soluňským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První. Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První. Soluňským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První. Sol 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("První. Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 list Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tessalonicenským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 list Soluňským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Soluňským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Sol 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. list Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalonicenským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. list Soluňským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Soluňským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Sol 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I list Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tessalonicenským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I list Soluňským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Soluňským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Sol 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. list Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tessalonicenským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. list Soluňským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesalonickým 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Soluňským 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Sol 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ces)", () => {
		const samples = [
			"První list Tesalonickým 1:1",
			"První Tessalonicenským 1:1",
			"První list Soluňským 1:1",
			"První Tesalonickým 1:1",
			"První Soluňským 1:1",
			"První Sol 1:1",
			"První Te 1:1",
			"První. list Tesalonickým 1:1",
			"První. Tessalonicenským 1:1",
			"První. list Soluňským 1:1",
			"První. Tesalonickým 1:1",
			"První. Soluňským 1:1",
			"První. Sol 1:1",
			"První. Te 1:1",
			"1 list Tesalonickým 1:1",
			"1 Tessalonicenským 1:1",
			"1 list Soluňským 1:1",
			"1 Tesalonickým 1:1",
			"1 Soluňským 1:1",
			"1 Sol 1:1",
			"1 Te 1:1",
			"1. list Tesalonickým 1:1",
			"1. Tessalonicenským 1:1",
			"1. list Soluňským 1:1",
			"1. Tesalonickým 1:1",
			"1. Soluňským 1:1",
			"1. Sol 1:1",
			"1. Te 1:1",
			"I list Tesalonickým 1:1",
			"I Tessalonicenským 1:1",
			"I list Soluňským 1:1",
			"I Tesalonickým 1:1",
			"I Soluňským 1:1",
			"I Sol 1:1",
			"I Te 1:1",
			"I. list Tesalonickým 1:1",
			"I. Tessalonicenským 1:1",
			"I. list Soluňským 1:1",
			"I. Tesalonickým 1:1",
			"I. Soluňským 1:1",
			"I. Sol 1:1",
			"I. Te 1:1",
			"1Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ces)", () => {
		assert.equal(p.parse("Druhá list Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá Tessalonicenským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá list Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá. list Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá. Tessalonicenským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá. list Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá. Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá. Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá. Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhá. Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý list Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý Tessalonicenským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý list Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý. list Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý. Tessalonicenským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý. list Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý. Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý. Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý. Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Druhý. Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 list Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessalonicenským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 list Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. list Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalonicenským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. list Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II list Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tessalonicenským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II list Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. list Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tessalonicenským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. list Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalonickým 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Soluňským 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ces)", () => {
		const samples = [
			"Druhá list Tesalonickým 1:1",
			"Druhá Tessalonicenským 1:1",
			"Druhá list Soluňským 1:1",
			"Druhá Tesalonickým 1:1",
			"Druhá Soluňským 1:1",
			"Druhá Sol 1:1",
			"Druhá Te 1:1",
			"Druhá. list Tesalonickým 1:1",
			"Druhá. Tessalonicenským 1:1",
			"Druhá. list Soluňským 1:1",
			"Druhá. Tesalonickým 1:1",
			"Druhá. Soluňským 1:1",
			"Druhá. Sol 1:1",
			"Druhá. Te 1:1",
			"Druhý list Tesalonickým 1:1",
			"Druhý Tessalonicenským 1:1",
			"Druhý list Soluňským 1:1",
			"Druhý Tesalonickým 1:1",
			"Druhý Soluňským 1:1",
			"Druhý Sol 1:1",
			"Druhý Te 1:1",
			"Druhý. list Tesalonickým 1:1",
			"Druhý. Tessalonicenským 1:1",
			"Druhý. list Soluňským 1:1",
			"Druhý. Tesalonickým 1:1",
			"Druhý. Soluňským 1:1",
			"Druhý. Sol 1:1",
			"Druhý. Te 1:1",
			"2 list Tesalonickým 1:1",
			"2 Tessalonicenským 1:1",
			"2 list Soluňským 1:1",
			"2 Tesalonickým 1:1",
			"2 Soluňským 1:1",
			"2 Sol 1:1",
			"2 Te 1:1",
			"2. list Tesalonickým 1:1",
			"2. Tessalonicenským 1:1",
			"2. list Soluňským 1:1",
			"2. Tesalonickým 1:1",
			"2. Soluňským 1:1",
			"2. Sol 1:1",
			"2. Te 1:1",
			"II list Tesalonickým 1:1",
			"II Tessalonicenským 1:1",
			"II list Soluňským 1:1",
			"II Tesalonickým 1:1",
			"II Soluňským 1:1",
			"II Sol 1:1",
			"II Te 1:1",
			"II. list Tesalonickým 1:1",
			"II. Tessalonicenským 1:1",
			"II. list Soluňským 1:1",
			"II. Tesalonickým 1:1",
			"II. Soluňským 1:1",
			"II. Sol 1:1",
			"II. Te 1:1",
			"2Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ces)", () => {
		assert.equal(p.parse("První list Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První list Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První Tm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První. list Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První. list Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První. Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První. Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První. Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První. Tm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 list Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 list Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. list Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. list Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I list Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I list Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. list Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. list Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timotejovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První list Timeteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("První. list Timeteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 list Timeteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. list Timeteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I list Timeteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. list Timeteovi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ces)", () => {
		const samples = [
			"První list Timotejovi 1:1",
			"První list Timoteovi 1:1",
			"První Timotejovi 1:1",
			"První Timoteovi 1:1",
			"První Timoteus 1:1",
			"První Tim 1:1",
			"První Tm 1:1",
			"První. list Timotejovi 1:1",
			"První. list Timoteovi 1:1",
			"První. Timotejovi 1:1",
			"První. Timoteovi 1:1",
			"První. Timoteus 1:1",
			"První. Tim 1:1",
			"První. Tm 1:1",
			"1 list Timotejovi 1:1",
			"1 list Timoteovi 1:1",
			"1 Timotejovi 1:1",
			"1 Timoteovi 1:1",
			"1 Timoteus 1:1",
			"1 Tim 1:1",
			"1 Tm 1:1",
			"1. list Timotejovi 1:1",
			"1. list Timoteovi 1:1",
			"1. Timotejovi 1:1",
			"1. Timoteovi 1:1",
			"1. Timoteus 1:1",
			"1. Tim 1:1",
			"1. Tm 1:1",
			"I list Timotejovi 1:1",
			"I list Timoteovi 1:1",
			"I Timotejovi 1:1",
			"I Timoteovi 1:1",
			"I Timoteus 1:1",
			"I Tim 1:1",
			"I Tm 1:1",
			"I. list Timotejovi 1:1",
			"I. list Timoteovi 1:1",
			"I. Timotejovi 1:1",
			"I. Timoteovi 1:1",
			"I. Timoteus 1:1",
			"I. Tim 1:1",
			"I. Tm 1:1",
			"První list Timeteovi 1:1",
			"První. list Timeteovi 1:1",
			"1 list Timeteovi 1:1",
			"1. list Timeteovi 1:1",
			"I list Timeteovi 1:1",
			"I. list Timeteovi 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ces)", () => {
		assert.equal(p.parse("Druhá list Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá list Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá. list Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá. list Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá. Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá. Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá. Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá. Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý list Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý list Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý. list Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý. list Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý. Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý. Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý. Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý. Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 list Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 list Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. list Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. list Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II list Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II list Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. list Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. list Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timotejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá list Timetejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhá. list Timetejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý list Timetejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Druhý. list Timetejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 list Timetejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. list Timetejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II list Timetejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. list Timetejovi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ces)", () => {
		const samples = [
			"Druhá list Timotejovi 1:1",
			"Druhá list Timoteovi 1:1",
			"Druhá Timotejovi 1:1",
			"Druhá Timoteovi 1:1",
			"Druhá Timoteus 1:1",
			"Druhá Tim 1:1",
			"Druhá Tm 1:1",
			"Druhá. list Timotejovi 1:1",
			"Druhá. list Timoteovi 1:1",
			"Druhá. Timotejovi 1:1",
			"Druhá. Timoteovi 1:1",
			"Druhá. Timoteus 1:1",
			"Druhá. Tim 1:1",
			"Druhá. Tm 1:1",
			"Druhý list Timotejovi 1:1",
			"Druhý list Timoteovi 1:1",
			"Druhý Timotejovi 1:1",
			"Druhý Timoteovi 1:1",
			"Druhý Timoteus 1:1",
			"Druhý Tim 1:1",
			"Druhý Tm 1:1",
			"Druhý. list Timotejovi 1:1",
			"Druhý. list Timoteovi 1:1",
			"Druhý. Timotejovi 1:1",
			"Druhý. Timoteovi 1:1",
			"Druhý. Timoteus 1:1",
			"Druhý. Tim 1:1",
			"Druhý. Tm 1:1",
			"2 list Timotejovi 1:1",
			"2 list Timoteovi 1:1",
			"2 Timotejovi 1:1",
			"2 Timoteovi 1:1",
			"2 Timoteus 1:1",
			"2 Tim 1:1",
			"2 Tm 1:1",
			"2. list Timotejovi 1:1",
			"2. list Timoteovi 1:1",
			"2. Timotejovi 1:1",
			"2. Timoteovi 1:1",
			"2. Timoteus 1:1",
			"2. Tim 1:1",
			"2. Tm 1:1",
			"II list Timotejovi 1:1",
			"II list Timoteovi 1:1",
			"II Timotejovi 1:1",
			"II Timoteovi 1:1",
			"II Timoteus 1:1",
			"II Tim 1:1",
			"II Tm 1:1",
			"II. list Timotejovi 1:1",
			"II. list Timoteovi 1:1",
			"II. Timotejovi 1:1",
			"II. Timoteovi 1:1",
			"II. Timoteus 1:1",
			"II. Tim 1:1",
			"II. Tm 1:1",
			"Druhá list Timetejovi 1:1",
			"Druhá. list Timetejovi 1:1",
			"Druhý list Timetejovi 1:1",
			"Druhý. list Timetejovi 1:1",
			"2 list Timetejovi 1:1",
			"2. list Timetejovi 1:1",
			"II list Timetejovi 1:1",
			"II. list Timetejovi 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ces)", () => {
		assert.equal(p.parse("List Titovi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titovi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tt 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ces)", () => {
		const samples = [
			"List Titovi 1:1",
			"Titovi 1:1",
			"Titus 1:1",
			"Tit 1:1",
			"Tt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ces)", () => {
		assert.equal(p.parse("List Filemonovi 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonovi 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ces)", () => {
		const samples = [
			"List Filemonovi 1:1",
			"Filemonovi 1:1",
			"Filemon 1:1",
			"Phlm 1:1",
			"Flm 1:1",
			"Fm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ces)", () => {
		assert.equal(p.parse("List Hebrejům 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("List Židům 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrejům 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Židům 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Žid 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Žd 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ces)", () => {
		const samples = [
			"List Hebrejům 1:1",
			"List Židům 1:1",
			"Hebrejům 1:1",
			"Židům 1:1",
			"Heb 1:1",
			"Žid 1:1",
			"Žd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ces)", () => {
		assert.equal(p.parse("List Jakubův 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakubův 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ces)", () => {
		const samples = [
			"List Jakubův 1:1",
			"Jakubův 1:1",
			"Jakub 1:1",
			"Jak 1:1",
			"Jas 1:1",
			"Jk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ces)", () => {
		assert.equal(p.parse("První list Petrův 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("První Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("První Petrův 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("První Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("První Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("První P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("První. list Petrův 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("První. Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("První. Petrův 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("První. Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("První. Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("První. P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 list Petrův 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petrův 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. list Petrův 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrův 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I list Petrův 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petrův 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. list Petrův 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petrova 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petrův 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ces)", () => {
		const samples = [
			"První list Petrův 1:1",
			"První Petrova 1:1",
			"První Petrův 1:1",
			"První Petr 1:1",
			"První Pt 1:1",
			"První P 1:1",
			"První. list Petrův 1:1",
			"První. Petrova 1:1",
			"První. Petrův 1:1",
			"První. Petr 1:1",
			"První. Pt 1:1",
			"První. P 1:1",
			"1 list Petrův 1:1",
			"1 Petrova 1:1",
			"1 Petrův 1:1",
			"1 Petr 1:1",
			"1 Pt 1:1",
			"1 P 1:1",
			"1. list Petrův 1:1",
			"1. Petrova 1:1",
			"1. Petrův 1:1",
			"1. Petr 1:1",
			"1. Pt 1:1",
			"1. P 1:1",
			"I list Petrův 1:1",
			"I Petrova 1:1",
			"I Petrův 1:1",
			"I Petr 1:1",
			"I Pt 1:1",
			"I P 1:1",
			"I. list Petrův 1:1",
			"I. Petrova 1:1",
			"I. Petrův 1:1",
			"I. Petr 1:1",
			"I. Pt 1:1",
			"I. P 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ces)", () => {
		assert.equal(p.parse("Druhá list Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá. list Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá. Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá. Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá. Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhá. P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý list Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý. list Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý. Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý. Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý. Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Druhý. P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 list Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. list Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II list Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. list Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petrova 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petrův 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ces)", () => {
		const samples = [
			"Druhá list Petrův 1:1",
			"Druhá Petrova 1:1",
			"Druhá Petrův 1:1",
			"Druhá Petr 1:1",
			"Druhá Pt 1:1",
			"Druhá P 1:1",
			"Druhá. list Petrův 1:1",
			"Druhá. Petrova 1:1",
			"Druhá. Petrův 1:1",
			"Druhá. Petr 1:1",
			"Druhá. Pt 1:1",
			"Druhá. P 1:1",
			"Druhý list Petrův 1:1",
			"Druhý Petrova 1:1",
			"Druhý Petrův 1:1",
			"Druhý Petr 1:1",
			"Druhý Pt 1:1",
			"Druhý P 1:1",
			"Druhý. list Petrův 1:1",
			"Druhý. Petrova 1:1",
			"Druhý. Petrův 1:1",
			"Druhý. Petr 1:1",
			"Druhý. Pt 1:1",
			"Druhý. P 1:1",
			"2 list Petrův 1:1",
			"2 Petrova 1:1",
			"2 Petrův 1:1",
			"2 Petr 1:1",
			"2 Pt 1:1",
			"2 P 1:1",
			"2. list Petrův 1:1",
			"2. Petrova 1:1",
			"2. Petrův 1:1",
			"2. Petr 1:1",
			"2. Pt 1:1",
			"2. P 1:1",
			"II list Petrův 1:1",
			"II Petrova 1:1",
			"II Petrův 1:1",
			"II Petr 1:1",
			"II Pt 1:1",
			"II P 1:1",
			"II. list Petrův 1:1",
			"II. Petrova 1:1",
			"II. Petrův 1:1",
			"II. Petr 1:1",
			"II. Pt 1:1",
			"II. P 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ces)", () => {
		assert.equal(p.parse("List Judův 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judova 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judův 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jd 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Ju 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ces)", () => {
		const samples = [
			"List Judův 1:1",
			"Judova 1:1",
			"Judův 1:1",
			"Juda 1:1",
			"Jude 1:1",
			"Jd 1:1",
			"Ju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (ces)", () => {
		assert.equal(p.parse("Tóbijáš 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobiáš 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tóbit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (ces)", () => {
		const samples = [
			"Tóbijáš 1:1",
			"Tobiáš 1:1",
			"Tóbit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (ces)", () => {
		assert.equal(p.parse("Júdit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Júd 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (ces)", () => {
		const samples = [
			"Júdit 1:1",
			"Jdt 1:1",
			"Júd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (ces)", () => {
		assert.equal(p.parse("Kniha Báruchova 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Kniha Bárukova 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Báruch 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Báruk 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bár 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (ces)", () => {
		const samples = [
			"Kniha Báruchova 1:1",
			"Kniha Bárukova 1:1",
			"Báruch 1:1",
			"Báruk 1:1",
			"Bar 1:1",
			"Bár 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (ces)", () => {
		assert.equal(p.parse("Zuzana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Zuz 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (ces)", () => {
		const samples = [
			"Zuzana 1:1",
			"Sus 1:1",
			"Zuz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (ces)", () => {
		assert.equal(p.parse("První Makabejská 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("První Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("První. Makabejská 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("První. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Makabejská 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabejská 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Makabejská 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Makabejská 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (ces)", () => {
		const samples = [
			"První Makabejská 1:1",
			"První Mak 1:1",
			"První. Makabejská 1:1",
			"První. Mak 1:1",
			"1 Makabejská 1:1",
			"1 Mak 1:1",
			"1. Makabejská 1:1",
			"1. Mak 1:1",
			"I Makabejská 1:1",
			"I Mak 1:1",
			"I. Makabejská 1:1",
			"I. Mak 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (ces)", () => {
		assert.equal(p.parse("Druhá Makabejská 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhá Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhá. Makabejská 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhá. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhý Makabejská 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhý Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhý. Makabejská 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Druhý. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Makabejská 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabejská 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Makabejská 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Makabejská 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (ces)", () => {
		const samples = [
			"Druhá Makabejská 1:1",
			"Druhá Mak 1:1",
			"Druhá. Makabejská 1:1",
			"Druhá. Mak 1:1",
			"Druhý Makabejská 1:1",
			"Druhý Mak 1:1",
			"Druhý. Makabejská 1:1",
			"Druhý. Mak 1:1",
			"2 Makabejská 1:1",
			"2 Mak 1:1",
			"2. Makabejská 1:1",
			"2. Mak 1:1",
			"II Makabejská 1:1",
			"II Mak 1:1",
			"II. Makabejská 1:1",
			"II. Mak 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (ces)", () => {
		assert.equal(p.parse("Třetí Makabejská 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Třetí Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Třetí. Makabejská 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Třetí. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Makabejská 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Makabejská 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Makabejská 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Makabejská 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (ces)", () => {
		const samples = [
			"Třetí Makabejská 1:1",
			"Třetí Mak 1:1",
			"Třetí. Makabejská 1:1",
			"Třetí. Mak 1:1",
			"3 Makabejská 1:1",
			"3 Mak 1:1",
			"3. Makabejská 1:1",
			"3. Mak 1:1",
			"III Makabejská 1:1",
			"III Mak 1:1",
			"III. Makabejská 1:1",
			"III. Mak 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (ces)", () => {
		assert.equal(p.parse("Čtvrtá Makabejská 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Čtvrtá Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Čtvrtá. Makabejská 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Čtvrtá. Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Makabejská 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Makabejská 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Makabejská 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Makabejská 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (ces)", () => {
		const samples = [
			"Čtvrtá Makabejská 1:1",
			"Čtvrtá Mak 1:1",
			"Čtvrtá. Makabejská 1:1",
			"Čtvrtá. Mak 1:1",
			"4 Makabejská 1:1",
			"4 Mak 1:1",
			"4. Makabejská 1:1",
			"4. Mak 1:1",
			"IV Makabejská 1:1",
			"IV Mak 1:1",
			"IV. Makabejská 1:1",
			"IV. Mak 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (ces)", () => {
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
describe("Parser helper should handle chapters (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (ces)", () => {
		assert.equal(p.parse("Titus 1:1, kapitola 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitola 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapitoly 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitoly 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapitol 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitol 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kap. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kap. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kap 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kap 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (ces)", () => {
		assert.equal(p.parse("Exod 1:1 verše 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verše 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (ces)", () => {
		assert.equal(p.parse("Exod 1:1 a 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 a 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 srv. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 srv. 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 srv 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 srv 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (ces)", () => {
		assert.equal(p.parse("Ps 3 titul, 4:2, 5:titul").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (ces)", () => {
		assert.equal(p.parse("Rev 3nn, 4:2nn").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle 'next' (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'next' (ces)", () => {
		assert.equal(p.parse("Rev 3:1n, 4:2n").osis(), "Rev.3.1-Rev.3.2,Rev.4.2-Rev.4.3");
		assert.equal(p.parse("Jude 1n, 2n").osis(), "Jude.1.1-Jude.1.2,Jude.1.2-Jude.1.3");
		assert.equal(p.parse("Gen 1:31n").osis(), "Gen.1.31-Gen.2.1");
	});
});
describe("Parser helper should handle translations (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ces)", () => {
		assert.deepEqual(p.parse("Lev 1 (B21)").osis_and_translations(), [["Lev.1","B21"]]);
	});
});
describe("Parser helper should handle book ranges (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ces)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("První list Janův - Třetí list Janův").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("První list Janův – Třetí list Janův").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("První list Janův — Třetí list Janův").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (ces)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (ces)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
