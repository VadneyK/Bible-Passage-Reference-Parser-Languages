import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nld.js";

describe("Localized book John (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nld)", () => {
		assert.equal(p.parse("Het Evangelie van Johannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Het evangelie naar Johannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Evangelie volgens Johannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nld)", () => {
		const samples = [
			"Het Evangelie van Johannes 1:1",
			"Het evangelie naar Johannes 1:1",
			"Johannes 1:1",
			"Joh 1:1",
			"Evangelie volgens Johannes 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (nld)", () => {
		assert.equal(p.parse("Eerste Mozes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Eerste. Mozes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1e Mozes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1e. Mozes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Mozes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. Mozes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mozes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mozes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Beresjiet 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gn 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (nld)", () => {
		const samples = [
			"Eerste Mozes 1:1",
			"Eerste. Mozes 1:1",
			"1e Mozes 1:1",
			"1e. Mozes 1:1",
			"I Mozes 1:1",
			"I. Mozes 1:1",
			"1 Mozes 1:1",
			"1. Mozes 1:1",
			"Beresjiet 1:1",
			"Genesis 1:1",
			"Gen 1:1",
			"Gn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (nld)", () => {
		assert.equal(p.parse("Tweede Mozes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Tweede. Mozes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2e Mozes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2e. Mozes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Mozes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. Mozes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mozes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mozes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Sjemot 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ex 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (nld)", () => {
		const samples = [
			"Tweede Mozes 1:1",
			"Tweede. Mozes 1:1",
			"2e Mozes 1:1",
			"2e. Mozes 1:1",
			"II Mozes 1:1",
			"II. Mozes 1:1",
			"2 Mozes 1:1",
			"2. Mozes 1:1",
			"Exodus 1:1",
			"Sjemot 1:1",
			"Exod 1:1",
			"Ex 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (nld)", () => {
		assert.equal(p.parse("Derde Mozes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Derde. Mozes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3e Mozes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3e. Mozes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Mozes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. Mozes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mozes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mozes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leviticus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Vajikra 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Wajikra 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (nld)", () => {
		const samples = [
			"Derde Mozes 1:1",
			"Derde. Mozes 1:1",
			"3e Mozes 1:1",
			"3e. Mozes 1:1",
			"III Mozes 1:1",
			"III. Mozes 1:1",
			"3 Mozes 1:1",
			"3. Mozes 1:1",
			"Leviticus 1:1",
			"Vajikra 1:1",
			"Wajikra 1:1",
			"Lev 1:1",
			"Lv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (nld)", () => {
		assert.equal(p.parse("Vierde Mozes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Vierde. Mozes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Mozes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. Mozes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mozes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mozes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Bamidbar 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Bemidbar 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numberi 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nu 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (nld)", () => {
		const samples = [
			"Vierde Mozes 1:1",
			"Vierde. Mozes 1:1",
			"IV Mozes 1:1",
			"IV. Mozes 1:1",
			"4 Mozes 1:1",
			"4. Mozes 1:1",
			"Bamidbar 1:1",
			"Bemidbar 1:1",
			"Numberi 1:1",
			"Numeri 1:1",
			"Num 1:1",
			"Nu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (nld)", () => {
		assert.equal(p.parse("Vijfde Mozes 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Vijfde. Mozes 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V Mozes 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V. Mozes 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mozes 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mozes 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronomium 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dewariem 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dt 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (nld)", () => {
		const samples = [
			"Vijfde Mozes 1:1",
			"Vijfde. Mozes 1:1",
			"V Mozes 1:1",
			"V. Mozes 1:1",
			"5 Mozes 1:1",
			"5. Mozes 1:1",
			"Deuteronomium 1:1",
			"Dewariem 1:1",
			"Deut 1:1",
			"Dt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (nld)", () => {
		assert.equal(p.parse("Bel en de draak 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (nld)", () => {
		const samples = [
			"Bel en de draak 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (nld)", () => {
		assert.equal(p.parse("Wijsheid van Jozua Ben Sirach 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Wijsheid van Jezus Sirach 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Wijsheid van Ben Sirach 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ecclesiasticus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Jezus Sirach 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirach 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (nld)", () => {
		const samples = [
			"Wijsheid van Jozua Ben Sirach 1:1",
			"Wijsheid van Jezus Sirach 1:1",
			"Wijsheid van Ben Sirach 1:1",
			"Ecclesiasticus 1:1",
			"Jezus Sirach 1:1",
			"Sirach 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (nld)", () => {
		assert.equal(p.parse("De wijsheid van Salomo 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Het boek der wijsheid 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wijsheid van Salomo 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wijsheid 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (nld)", () => {
		const samples = [
			"De wijsheid van Salomo 1:1",
			"Het boek der wijsheid 1:1",
			"Wijsheid van Salomo 1:1",
			"Wijsheid 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (nld)", () => {
		assert.equal(p.parse("Klaagliederen 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Klaagl 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kl 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("De Klaagliederen van Jeremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Klaagliederen van Jeremia 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (nld)", () => {
		const samples = [
			"Klaagliederen 1:1",
			"Klaagl 1:1",
			"Lam 1:1",
			"Kl 1:1",
			"De Klaagliederen van Jeremia 1:1",
			"Klaagliederen van Jeremia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (nld)", () => {
		assert.equal(p.parse("Brief van Jeremia 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (nld)", () => {
		const samples = [
			"Brief van Jeremia 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nld)", () => {
		assert.equal(p.parse("Openbaring van Johannes 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Openbaringen 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Openbaring 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalyps 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Openb 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apc 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apk 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Op 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("De Openbaring van Johannes 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apokalyps 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nld)", () => {
		const samples = [
			"Openbaring van Johannes 1:1",
			"Openbaringen 1:1",
			"Openbaring 1:1",
			"Apocalyps 1:1",
			"Openb 1:1",
			"Apc 1:1",
			"Apk 1:1",
			"Rev 1:1",
			"Op 1:1",
			"De Openbaring van Johannes 1:1",
			"Apokalyps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (nld)", () => {
		assert.equal(p.parse("Manasse 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Man 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (nld)", () => {
		const samples = [
			"Manasse 1:1",
			"PrMan 1:1",
			"Man 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (nld)", () => {
		assert.equal(p.parse("Jozua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (nld)", () => {
		const samples = [
			"Jozua 1:1",
			"Josh 1:1",
			"Joz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (nld)", () => {
		assert.equal(p.parse("Richteren 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Rechters 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Richtere 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Recht 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Richt 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Re 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ri 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Richters 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (nld)", () => {
		const samples = [
			"Richteren 1:1",
			"Rechters 1:1",
			"Richtere 1:1",
			"Recht 1:1",
			"Richt 1:1",
			"Judg 1:1",
			"Re 1:1",
			"Ri 1:1",
			"Richters 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (nld)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rt 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (nld)", () => {
		const samples = [
			"Ruth 1:1",
			"Rt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (nld)", () => {
		assert.equal(p.parse("Eerste Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Eerste. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1e Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1e. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Derde Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Derde. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3e Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3e. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("III Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("III. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3 Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Eerste Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Eerste. Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1e Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1e. Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Derde Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Derde. Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3e Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3e. Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("III Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("III. Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3 Ezra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3. Ezra 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (nld)", () => {
		const samples = [
			"Eerste Esdras 1:1",
			"Eerste. Esdras 1:1",
			"1e Esdras 1:1",
			"1e. Esdras 1:1",
			"I Esdras 1:1",
			"I. Esdras 1:1",
			"1 Esdras 1:1",
			"1. Esdras 1:1",
			"Derde Esdras 1:1",
			"Derde. Esdras 1:1",
			"3e Esdras 1:1",
			"3e. Esdras 1:1",
			"III Esdras 1:1",
			"III. Esdras 1:1",
			"3 Esdras 1:1",
			"3. Esdras 1:1",
			"1Esd 1:1",
			"Eerste Ezra 1:1",
			"Eerste. Ezra 1:1",
			"1e Ezra 1:1",
			"1e. Ezra 1:1",
			"I Ezra 1:1",
			"I. Ezra 1:1",
			"1 Ezra 1:1",
			"1. Ezra 1:1",
			"Derde Ezra 1:1",
			"Derde. Ezra 1:1",
			"3e Ezra 1:1",
			"3e. Ezra 1:1",
			"III Ezra 1:1",
			"III. Ezra 1:1",
			"3 Ezra 1:1",
			"3. Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (nld)", () => {
		assert.equal(p.parse("Vierde Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Vierde. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("IV Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("IV. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4 Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Tweede Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Tweede. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2e Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2e. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Vierde Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Vierde. Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("IV Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("IV. Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4 Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4. Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Tweede Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Tweede. Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2e Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2e. Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ezra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ezra 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (nld)", () => {
		const samples = [
			"Vierde Esdras 1:1",
			"Vierde. Esdras 1:1",
			"IV Esdras 1:1",
			"IV. Esdras 1:1",
			"4 Esdras 1:1",
			"4. Esdras 1:1",
			"Tweede Esdras 1:1",
			"Tweede. Esdras 1:1",
			"2e Esdras 1:1",
			"2e. Esdras 1:1",
			"II Esdras 1:1",
			"II. Esdras 1:1",
			"2 Esdras 1:1",
			"2. Esdras 1:1",
			"2Esd 1:1",
			"Vierde Ezra 1:1",
			"Vierde. Ezra 1:1",
			"IV Ezra 1:1",
			"IV. Ezra 1:1",
			"4 Ezra 1:1",
			"4. Ezra 1:1",
			"Tweede Ezra 1:1",
			"Tweede. Ezra 1:1",
			"2e Ezra 1:1",
			"2e. Ezra 1:1",
			"II Ezra 1:1",
			"II. Ezra 1:1",
			"2 Ezra 1:1",
			"2. Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (nld)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (nld)", () => {
		const samples = [
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (nld)", () => {
		assert.equal(p.parse("Jesaja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jes 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Js 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (nld)", () => {
		const samples = [
			"Jesaja 1:1",
			"Isa 1:1",
			"Jes 1:1",
			"Js 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (nld)", () => {
		assert.equal(p.parse("Eerste Samuël 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Eerste Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Eerste. Samuël 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Eerste. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1e Samuël 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1e Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1e. Samuël 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1e. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuël 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuël 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuël 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuël 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Samuel I 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 S 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Het Eerste Boek van Samuël 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Het eerste boek Samuël 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (nld)", () => {
		const samples = [
			"Eerste Samuël 1:1",
			"Eerste Sam 1:1",
			"Eerste. Samuël 1:1",
			"Eerste. Sam 1:1",
			"1e Samuël 1:1",
			"1e Sam 1:1",
			"1e. Samuël 1:1",
			"1e. Sam 1:1",
			"I Samuël 1:1",
			"I Sam 1:1",
			"I. Samuël 1:1",
			"I. Sam 1:1",
			"1 Samuël 1:1",
			"1 Sam 1:1",
			"1. Samuël 1:1",
			"1. Sam 1:1",
			"Samuel I 1:1",
			"1 Samuel 1:1",
			"1Sam 1:1",
			"1 S 1:1",
			"Het Eerste Boek van Samuël 1:1",
			"Het eerste boek Samuël 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (nld)", () => {
		assert.equal(p.parse("Tweede Samuël 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Tweede Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Tweede. Samuël 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Tweede. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2e Samuël 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2e Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2e. Samuël 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2e. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuël 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuël 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuël 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuël 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Samuel II 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Het Tweede Boek van Samuël 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Het tweede boek Samuël 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (nld)", () => {
		const samples = [
			"Tweede Samuël 1:1",
			"Tweede Sam 1:1",
			"Tweede. Samuël 1:1",
			"Tweede. Sam 1:1",
			"2e Samuël 1:1",
			"2e Sam 1:1",
			"2e. Samuël 1:1",
			"2e. Sam 1:1",
			"II Samuël 1:1",
			"II Sam 1:1",
			"II. Samuël 1:1",
			"II. Sam 1:1",
			"2 Samuël 1:1",
			"2 Sam 1:1",
			"2. Samuël 1:1",
			"2. Sam 1:1",
			"Samuel II 1:1",
			"2 Samuel 1:1",
			"2Sam 1:1",
			"2 S 1:1",
			"Het Tweede Boek van Samuël 1:1",
			"Het tweede boek Samuël 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (nld)", () => {
		assert.equal(p.parse("Eerste Koningen 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Eerste Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Eerste Ko 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Eerste. Koningen 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Eerste. Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Eerste. Ko 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1e Koningen 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1e Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1e Ko 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1e. Koningen 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1e. Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1e. Ko 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Koningen 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Ko 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Koningen 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Ko 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Koningen 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Ko 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Koningen 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ko 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Het Eerste Boek der Koningen 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (nld)", () => {
		const samples = [
			"Eerste Koningen 1:1",
			"Eerste Kon 1:1",
			"Eerste Ko 1:1",
			"Eerste. Koningen 1:1",
			"Eerste. Kon 1:1",
			"Eerste. Ko 1:1",
			"1e Koningen 1:1",
			"1e Kon 1:1",
			"1e Ko 1:1",
			"1e. Koningen 1:1",
			"1e. Kon 1:1",
			"1e. Ko 1:1",
			"I Koningen 1:1",
			"I Kon 1:1",
			"I Ko 1:1",
			"I. Koningen 1:1",
			"I. Kon 1:1",
			"I. Ko 1:1",
			"1 Koningen 1:1",
			"1 Kon 1:1",
			"1 Ko 1:1",
			"1. Koningen 1:1",
			"1. Kon 1:1",
			"1. Ko 1:1",
			"1Kgs 1:1",
			"Het Eerste Boek der Koningen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (nld)", () => {
		assert.equal(p.parse("Tweede Koningen 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Tweede Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Tweede Ko 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Tweede. Koningen 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Tweede. Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Tweede. Ko 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2e Koningen 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2e Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2e Ko 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2e. Koningen 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2e. Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2e. Ko 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Koningen 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Ko 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Koningen 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Ko 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Koningen 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Ko 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Koningen 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ko 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Het Tweede Boek der Koningen 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (nld)", () => {
		const samples = [
			"Tweede Koningen 1:1",
			"Tweede Kon 1:1",
			"Tweede Ko 1:1",
			"Tweede. Koningen 1:1",
			"Tweede. Kon 1:1",
			"Tweede. Ko 1:1",
			"2e Koningen 1:1",
			"2e Kon 1:1",
			"2e Ko 1:1",
			"2e. Koningen 1:1",
			"2e. Kon 1:1",
			"2e. Ko 1:1",
			"II Koningen 1:1",
			"II Kon 1:1",
			"II Ko 1:1",
			"II. Koningen 1:1",
			"II. Kon 1:1",
			"II. Ko 1:1",
			"2 Koningen 1:1",
			"2 Kon 1:1",
			"2 Ko 1:1",
			"2. Koningen 1:1",
			"2. Kon 1:1",
			"2. Ko 1:1",
			"2Kgs 1:1",
			"Het Tweede Boek der Koningen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (nld)", () => {
		assert.equal(p.parse("Eerste Kronieken 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Eerste Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Eerste. Kronieken 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Eerste. Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1e Kronieken 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1e Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1e. Kronieken 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1e. Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kronieken 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kronieken 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kronieken 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronieken 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Het Eerste Boek der Kronieken 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (nld)", () => {
		const samples = [
			"Eerste Kronieken 1:1",
			"Eerste Kron 1:1",
			"Eerste. Kronieken 1:1",
			"Eerste. Kron 1:1",
			"1e Kronieken 1:1",
			"1e Kron 1:1",
			"1e. Kronieken 1:1",
			"1e. Kron 1:1",
			"I Kronieken 1:1",
			"I Kron 1:1",
			"I. Kronieken 1:1",
			"I. Kron 1:1",
			"1 Kronieken 1:1",
			"1 Kron 1:1",
			"1. Kronieken 1:1",
			"1. Kron 1:1",
			"1 Kr 1:1",
			"1Chr 1:1",
			"Het Eerste Boek der Kronieken 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (nld)", () => {
		assert.equal(p.parse("Tweede Kronieken 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Tweede Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Tweede. Kronieken 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Tweede. Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2e Kronieken 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2e Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2e. Kronieken 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2e. Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kronieken 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kronieken 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kronieken 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronieken 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Het Tweede Boek der Kronieken 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (nld)", () => {
		const samples = [
			"Tweede Kronieken 1:1",
			"Tweede Kron 1:1",
			"Tweede. Kronieken 1:1",
			"Tweede. Kron 1:1",
			"2e Kronieken 1:1",
			"2e Kron 1:1",
			"2e. Kronieken 1:1",
			"2e. Kron 1:1",
			"II Kronieken 1:1",
			"II Kron 1:1",
			"II. Kronieken 1:1",
			"II. Kron 1:1",
			"2 Kronieken 1:1",
			"2 Kron 1:1",
			"2. Kronieken 1:1",
			"2. Kron 1:1",
			"2 Kr 1:1",
			"2Chr 1:1",
			"Het Tweede Boek der Kronieken 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (nld)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (nld)", () => {
		const samples = [
			"Nehemia 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (nld)", () => {
		assert.equal(p.parse("Ester (Grieks) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester (Gr.) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester (Gr) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Est gr 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (nld)", () => {
		const samples = [
			"Ester (Grieks) 1:1",
			"Ester (Gr.) 1:1",
			"Ester (Gr) 1:1",
			"Est gr 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (nld)", () => {
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (nld)", () => {
		const samples = [
			"Esther 1:1",
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (nld)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (nld)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (nld)", () => {
		assert.equal(p.parse("Psalmen 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (nld)", () => {
		const samples = [
			"Psalmen 1:1",
			"Psalm 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (nld)", () => {
		assert.equal(p.parse("Gebed van Azarja 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (nld)", () => {
		const samples = [
			"Gebed van Azarja 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (nld)", () => {
		assert.equal(p.parse("Spreuken 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Spr 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("De Spreuken van Salomo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("De Spreuken 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (nld)", () => {
		const samples = [
			"Spreuken 1:1",
			"Prov 1:1",
			"Spr 1:1",
			"De Spreuken van Salomo 1:1",
			"De Spreuken 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (nld)", () => {
		assert.equal(p.parse("Prediker 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Koheleth 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Qoheleth 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kohelet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Qohelet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pred 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pr 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("De Prediker 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (nld)", () => {
		const samples = [
			"Prediker 1:1",
			"Koheleth 1:1",
			"Qoheleth 1:1",
			"Kohelet 1:1",
			"Qohelet 1:1",
			"Eccl 1:1",
			"Pred 1:1",
			"Pr 1:1",
			"De Prediker 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (nld)", () => {
		assert.equal(p.parse("Gezang der drie mannen in het vuur 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Lied van de drie jongemannen 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (nld)", () => {
		const samples = [
			"Gezang der drie mannen in het vuur 1:1",
			"Lied van de drie jongemannen 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (nld)", () => {
		assert.equal(p.parse("Canticum canticorum 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hooglied 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hoogl 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hl 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Het Hooglied van Salomo 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (nld)", () => {
		const samples = [
			"Canticum canticorum 1:1",
			"Hooglied 1:1",
			"Hoogl 1:1",
			"Song 1:1",
			"Hl 1:1",
			"Het Hooglied van Salomo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (nld)", () => {
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jr 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (nld)", () => {
		const samples = [
			"Jeremia 1:1",
			"Jer 1:1",
			"Jr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (nld)", () => {
		assert.equal(p.parse("Ezechiël 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezech 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (nld)", () => {
		const samples = [
			"Ezechiël 1:1",
			"Ezech 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (nld)", () => {
		assert.equal(p.parse("Daniël 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Da 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (nld)", () => {
		const samples = [
			"Daniël 1:1",
			"Dan 1:1",
			"Da 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (nld)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoséa 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (nld)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos 1:1",
			"Hoséa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (nld)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joël 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (nld)", () => {
		const samples = [
			"Joel 1:1",
			"Joël 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (nld)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (nld)", () => {
		const samples = [
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (nld)", () => {
		assert.equal(p.parse("Obadja 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (nld)", () => {
		const samples = [
			"Obadja 1:1",
			"Obad 1:1",
			"Ob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (nld)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (nld)", () => {
		const samples = [
			"Jonah 1:1",
			"Jona 1:1",
			"Jon 1:1",
			"Jonas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (nld)", () => {
		assert.equal(p.parse("Micha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mica 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (nld)", () => {
		const samples = [
			"Micha 1:1",
			"Mica 1:1",
			"Mic 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (nld)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (nld)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (nld)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (nld)", () => {
		const samples = [
			"Habakuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (nld)", () => {
		assert.equal(p.parse("Sefanja 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefanja 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (nld)", () => {
		const samples = [
			"Sefanja 1:1",
			"Zefanja 1:1",
			"Zeph 1:1",
			"Sef 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (nld)", () => {
		assert.equal(p.parse("Haggaï 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagg 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (nld)", () => {
		const samples = [
			"Haggaï 1:1",
			"Haggai 1:1",
			"Hagg 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (nld)", () => {
		assert.equal(p.parse("Zacharia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zach 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zacharias 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (nld)", () => {
		const samples = [
			"Zacharia 1:1",
			"Zach 1:1",
			"Zech 1:1",
			"Zacharias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (nld)", () => {
		assert.equal(p.parse("Maleachi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (nld)", () => {
		const samples = [
			"Maleachi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nld)", () => {
		assert.equal(p.parse("Evangelie volgens Matteüs 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mattheüs 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matthéüs 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matteüs 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matth 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Het Evangelie van Mattheus 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Het evangelie naar Matteüs 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nld)", () => {
		const samples = [
			"Evangelie volgens Matteüs 1:1",
			"Mattheüs 1:1",
			"Matthéüs 1:1",
			"Matteüs 1:1",
			"Matth 1:1",
			"Matt 1:1",
			"Mat 1:1",
			"Mt 1:1",
			"Het Evangelie van Mattheus 1:1",
			"Het evangelie naar Matteüs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nld)", () => {
		assert.equal(p.parse("Evangelie volgens Marcus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Evangelie volgens Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marcus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Het Evangelie van Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Het evangelie naar Marcus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Het Evangelie naar Markus 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nld)", () => {
		const samples = [
			"Evangelie volgens Marcus 1:1",
			"Evangelie volgens Markus 1:1",
			"Marcus 1:1",
			"Markus 1:1",
			"Marc 1:1",
			"Mark 1:1",
			"Mc 1:1",
			"Mk 1:1",
			"Mr 1:1",
			"Het Evangelie van Markus 1:1",
			"Het evangelie naar Marcus 1:1",
			"Het Evangelie naar Markus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nld)", () => {
		assert.equal(p.parse("Evangelie volgens Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Evangelie volgens Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Het Evangelie van Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Het evangelie naar Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Het Evangelie naar Lukas 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nld)", () => {
		const samples = [
			"Evangelie volgens Lucas 1:1",
			"Evangelie volgens Lukas 1:1",
			"Lucas 1:1",
			"Lukas 1:1",
			"Luke 1:1",
			"Luc 1:1",
			"Luk 1:1",
			"Lc 1:1",
			"Lk 1:1",
			"Het Evangelie van Lukas 1:1",
			"Het evangelie naar Lucas 1:1",
			"Het Evangelie naar Lukas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nld)", () => {
		assert.equal(p.parse("1 Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Eerste Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Eerste Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Eerste. Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Eerste. Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1e Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1e Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1e. Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1e. Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("De Eerste Algemene Brief van den Apostel Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("De eerste brief van Johannes 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nld)", () => {
		const samples = [
			"1 Johannes 1:1",
			"1John 1:1",
			"1 Joh 1:1",
			"Eerste Johannes 1:1",
			"Eerste Joh 1:1",
			"Eerste. Johannes 1:1",
			"Eerste. Joh 1:1",
			"1e Johannes 1:1",
			"1e Joh 1:1",
			"1e. Johannes 1:1",
			"1e. Joh 1:1",
			"I Johannes 1:1",
			"I Joh 1:1",
			"I. Johannes 1:1",
			"I. Joh 1:1",
			"1. Johannes 1:1",
			"1. Joh 1:1",
			"De Eerste Algemene Brief van den Apostel Johannes 1:1",
			"De eerste brief van Johannes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nld)", () => {
		assert.equal(p.parse("2 Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Tweede Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Tweede Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Tweede. Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Tweede. Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2e Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2e Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2e. Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2e. Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("De Tweede Algemene Brief van den Apostel Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("De tweede brief van Johannes 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nld)", () => {
		const samples = [
			"2 Johannes 1:1",
			"2John 1:1",
			"2 Joh 1:1",
			"Tweede Johannes 1:1",
			"Tweede Joh 1:1",
			"Tweede. Johannes 1:1",
			"Tweede. Joh 1:1",
			"2e Johannes 1:1",
			"2e Joh 1:1",
			"2e. Johannes 1:1",
			"2e. Joh 1:1",
			"II Johannes 1:1",
			"II Joh 1:1",
			"II. Johannes 1:1",
			"II. Joh 1:1",
			"2. Johannes 1:1",
			"2. Joh 1:1",
			"De Tweede Algemene Brief van den Apostel Johannes 1:1",
			"De tweede brief van Johannes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nld)", () => {
		assert.equal(p.parse("3 Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Derde Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Derde Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Derde. Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Derde. Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3e Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3e Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3e. Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3e. Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("De Derde Algemene Brief van den Apostel Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("De derde brief van Johannes 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nld)", () => {
		const samples = [
			"3 Johannes 1:1",
			"3John 1:1",
			"3 Joh 1:1",
			"Derde Johannes 1:1",
			"Derde Joh 1:1",
			"Derde. Johannes 1:1",
			"Derde. Joh 1:1",
			"3e Johannes 1:1",
			"3e Joh 1:1",
			"3e. Johannes 1:1",
			"3e. Joh 1:1",
			"III Johannes 1:1",
			"III Joh 1:1",
			"III. Johannes 1:1",
			"III. Joh 1:1",
			"3. Johannes 1:1",
			"3. Joh 1:1",
			"De Derde Algemene Brief van den Apostel Johannes 1:1",
			"De derde brief van Johannes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nld)", () => {
		assert.equal(p.parse("Handelingen van de apostelen 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Handelingen der apostelen 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Handelingen 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hand 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hnd 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("De Handelingen der Apostelen 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nld)", () => {
		const samples = [
			"Handelingen van de apostelen 1:1",
			"Handelingen der apostelen 1:1",
			"Handelingen 1:1",
			"Acts 1:1",
			"Hand 1:1",
			"Hnd 1:1",
			"De Handelingen der Apostelen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nld)", () => {
		assert.equal(p.parse("Romeinenbrief 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romeinen 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("De Brief van den Apostel Paulus aan de Romeinen 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("De brief van Paulus aan de Romeinen 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nld)", () => {
		const samples = [
			"Romeinenbrief 1:1",
			"Romeinen 1:1",
			"Rom 1:1",
			"De Brief van den Apostel Paulus aan de Romeinen 1:1",
			"De brief van Paulus aan de Romeinen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nld)", () => {
		assert.equal(p.parse("Eerste Corinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste Korinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste Corintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste Corinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste Korintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste Korinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste Corintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste Korintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste Corinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste Korinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste. Corinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste. Korinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste. Corintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste. Corinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste. Korintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste. Korinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste. Corintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste. Korintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste. Corinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste. Korinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Eerste. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e Corinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e Korinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e Corintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e Corinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e Korintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e Korinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e Corintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e Korintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e Corinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e Korinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e. Corinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e. Korinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e. Corintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e. Corinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e. Korintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e. Korinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e. Corintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e. Korintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e. Corinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e. Korinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1e. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinthiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintiër 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("De Eerste Brief van den Apostel Paulus aan die van Korinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("De eerste brief van Paulus aan de Korintiërs 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nld)", () => {
		const samples = [
			"Eerste Corinthiërs 1:1",
			"Eerste Korinthiërs 1:1",
			"Eerste Corintiërs 1:1",
			"Eerste Corinthiër 1:1",
			"Eerste Korintiërs 1:1",
			"Eerste Korinthiër 1:1",
			"Eerste Corintiër 1:1",
			"Eerste Korintiër 1:1",
			"Eerste Corinthe 1:1",
			"Eerste Korinthe 1:1",
			"Eerste Kor 1:1",
			"Eerste. Corinthiërs 1:1",
			"Eerste. Korinthiërs 1:1",
			"Eerste. Corintiërs 1:1",
			"Eerste. Corinthiër 1:1",
			"Eerste. Korintiërs 1:1",
			"Eerste. Korinthiër 1:1",
			"Eerste. Corintiër 1:1",
			"Eerste. Korintiër 1:1",
			"Eerste. Corinthe 1:1",
			"Eerste. Korinthe 1:1",
			"Eerste. Kor 1:1",
			"1e Corinthiërs 1:1",
			"1e Korinthiërs 1:1",
			"1e Corintiërs 1:1",
			"1e Corinthiër 1:1",
			"1e Korintiërs 1:1",
			"1e Korinthiër 1:1",
			"1e Corintiër 1:1",
			"1e Korintiër 1:1",
			"1e Corinthe 1:1",
			"1e Korinthe 1:1",
			"1e Kor 1:1",
			"1e. Corinthiërs 1:1",
			"1e. Korinthiërs 1:1",
			"1e. Corintiërs 1:1",
			"1e. Corinthiër 1:1",
			"1e. Korintiërs 1:1",
			"1e. Korinthiër 1:1",
			"1e. Corintiër 1:1",
			"1e. Korintiër 1:1",
			"1e. Corinthe 1:1",
			"1e. Korinthe 1:1",
			"1e. Kor 1:1",
			"I Corinthiërs 1:1",
			"I Korinthiërs 1:1",
			"I Corintiërs 1:1",
			"I Corinthiër 1:1",
			"I Korintiërs 1:1",
			"I Korinthiër 1:1",
			"I Corintiër 1:1",
			"I Korintiër 1:1",
			"I Corinthe 1:1",
			"I Korinthe 1:1",
			"I Kor 1:1",
			"I. Corinthiërs 1:1",
			"I. Korinthiërs 1:1",
			"I. Corintiërs 1:1",
			"I. Corinthiër 1:1",
			"I. Korintiërs 1:1",
			"I. Korinthiër 1:1",
			"I. Corintiër 1:1",
			"I. Korintiër 1:1",
			"I. Corinthe 1:1",
			"I. Korinthe 1:1",
			"I. Kor 1:1",
			"1 Corinthiërs 1:1",
			"1 Korinthiërs 1:1",
			"1 Corintiërs 1:1",
			"1 Corinthiër 1:1",
			"1 Korintiërs 1:1",
			"1 Korinthiër 1:1",
			"1 Corintiër 1:1",
			"1 Korintiër 1:1",
			"1 Corinthe 1:1",
			"1 Korinthe 1:1",
			"1 Kor 1:1",
			"1. Corinthiërs 1:1",
			"1. Korinthiërs 1:1",
			"1. Corintiërs 1:1",
			"1. Corinthiër 1:1",
			"1. Korintiërs 1:1",
			"1. Korinthiër 1:1",
			"1. Corintiër 1:1",
			"1. Korintiër 1:1",
			"1. Corinthe 1:1",
			"1. Korinthe 1:1",
			"1. Kor 1:1",
			"1Cor 1:1",
			"De Eerste Brief van den Apostel Paulus aan die van Korinthe 1:1",
			"De eerste brief van Paulus aan de Korintiërs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nld)", () => {
		assert.equal(p.parse("Tweede Corinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede Korinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede Corintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede Corinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede Korintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede Korinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede Corintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede Korintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede Corinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede Korinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede. Corinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede. Korinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede. Corintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede. Corinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede. Korintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede. Korinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede. Corintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede. Korintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede. Corinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede. Korinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tweede. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e Corinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e Korinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e Corintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e Corinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e Korintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e Korinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e Corintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e Korintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e Corinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e Korinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e. Corinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e. Korinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e. Corintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e. Corinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e. Korintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e. Korinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e. Corintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e. Korintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e. Corinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e. Korinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2e. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinthiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintiër 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("De Tweede Brief van den Apostel Paulus aan die van Korinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("De tweede brief van Paulus aan de Korintiërs 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nld)", () => {
		const samples = [
			"Tweede Corinthiërs 1:1",
			"Tweede Korinthiërs 1:1",
			"Tweede Corintiërs 1:1",
			"Tweede Corinthiër 1:1",
			"Tweede Korintiërs 1:1",
			"Tweede Korinthiër 1:1",
			"Tweede Corintiër 1:1",
			"Tweede Korintiër 1:1",
			"Tweede Corinthe 1:1",
			"Tweede Korinthe 1:1",
			"Tweede Kor 1:1",
			"Tweede. Corinthiërs 1:1",
			"Tweede. Korinthiërs 1:1",
			"Tweede. Corintiërs 1:1",
			"Tweede. Corinthiër 1:1",
			"Tweede. Korintiërs 1:1",
			"Tweede. Korinthiër 1:1",
			"Tweede. Corintiër 1:1",
			"Tweede. Korintiër 1:1",
			"Tweede. Corinthe 1:1",
			"Tweede. Korinthe 1:1",
			"Tweede. Kor 1:1",
			"2e Corinthiërs 1:1",
			"2e Korinthiërs 1:1",
			"2e Corintiërs 1:1",
			"2e Corinthiër 1:1",
			"2e Korintiërs 1:1",
			"2e Korinthiër 1:1",
			"2e Corintiër 1:1",
			"2e Korintiër 1:1",
			"2e Corinthe 1:1",
			"2e Korinthe 1:1",
			"2e Kor 1:1",
			"2e. Corinthiërs 1:1",
			"2e. Korinthiërs 1:1",
			"2e. Corintiërs 1:1",
			"2e. Corinthiër 1:1",
			"2e. Korintiërs 1:1",
			"2e. Korinthiër 1:1",
			"2e. Corintiër 1:1",
			"2e. Korintiër 1:1",
			"2e. Corinthe 1:1",
			"2e. Korinthe 1:1",
			"2e. Kor 1:1",
			"II Corinthiërs 1:1",
			"II Korinthiërs 1:1",
			"II Corintiërs 1:1",
			"II Corinthiër 1:1",
			"II Korintiërs 1:1",
			"II Korinthiër 1:1",
			"II Corintiër 1:1",
			"II Korintiër 1:1",
			"II Corinthe 1:1",
			"II Korinthe 1:1",
			"II Kor 1:1",
			"II. Corinthiërs 1:1",
			"II. Korinthiërs 1:1",
			"II. Corintiërs 1:1",
			"II. Corinthiër 1:1",
			"II. Korintiërs 1:1",
			"II. Korinthiër 1:1",
			"II. Corintiër 1:1",
			"II. Korintiër 1:1",
			"II. Corinthe 1:1",
			"II. Korinthe 1:1",
			"II. Kor 1:1",
			"2 Corinthiërs 1:1",
			"2 Korinthiërs 1:1",
			"2 Corintiërs 1:1",
			"2 Corinthiër 1:1",
			"2 Korintiërs 1:1",
			"2 Korinthiër 1:1",
			"2 Corintiër 1:1",
			"2 Korintiër 1:1",
			"2 Corinthe 1:1",
			"2 Korinthe 1:1",
			"2 Kor 1:1",
			"2. Corinthiërs 1:1",
			"2. Korinthiërs 1:1",
			"2. Corintiërs 1:1",
			"2. Corinthiër 1:1",
			"2. Korintiërs 1:1",
			"2. Korinthiër 1:1",
			"2. Corintiër 1:1",
			"2. Korintiër 1:1",
			"2. Corinthe 1:1",
			"2. Korinthe 1:1",
			"2. Kor 1:1",
			"2Cor 1:1",
			"De Tweede Brief van den Apostel Paulus aan die van Korinthe 1:1",
			"De tweede brief van Paulus aan de Korintiërs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nld)", () => {
		assert.equal(p.parse("Galatenbrief 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaten 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("De Brief van den Apostel Paulus aan de Galaten 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("De brief van Paulus aan de Galaten 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nld)", () => {
		const samples = [
			"Galatenbrief 1:1",
			"Galaten 1:1",
			"Gal 1:1",
			"De Brief van den Apostel Paulus aan de Galaten 1:1",
			"De brief van Paulus aan de Galaten 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nld)", () => {
		assert.equal(p.parse("Efeziërs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efez 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("De Brief van den Apostel Paulus aan die van Efeze 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("De brief van Paulus aan de Efeziërs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeze 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesiers 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nld)", () => {
		const samples = [
			"Efeziërs 1:1",
			"Efez 1:1",
			"Eph 1:1",
			"Ef 1:1",
			"De Brief van den Apostel Paulus aan die van Efeze 1:1",
			"De brief van Paulus aan de Efeziërs 1:1",
			"Efeze 1:1",
			"Efesiers 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nld)", () => {
		assert.equal(p.parse("Filippenzen 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("De Brief van den Apostel Paulus aan de Filippensen 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("De brief van Paulus aan de Filippenzen 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nld)", () => {
		const samples = [
			"Filippenzen 1:1",
			"Filip 1:1",
			"Phil 1:1",
			"Fil 1:1",
			"De Brief van den Apostel Paulus aan de Filippensen 1:1",
			"De brief van Paulus aan de Filippenzen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nld)", () => {
		assert.equal(p.parse("Colossenzen 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolossenzen 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("De Brief van den Apostel Paulus aan de Kolossensen 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("De brief van Paulus aan de Kolossenzen 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nld)", () => {
		const samples = [
			"Colossenzen 1:1",
			"Kolossenzen 1:1",
			"Col 1:1",
			"Kol 1:1",
			"De Brief van den Apostel Paulus aan de Kolossensen 1:1",
			"De brief van Paulus aan de Kolossenzen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nld)", () => {
		assert.equal(p.parse("Eerste Thessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Eerste Tessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Eerste Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Eerste Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Eerste Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Eerste. Thessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Eerste. Tessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Eerste. Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Eerste. Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Eerste. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1e Thessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1e Tessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1e Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1e Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1e Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1e. Thessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1e. Tessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1e. Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1e. Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1e. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalonicenzen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("De Eerste Brief van den Apostel Paulus aan de Thessalonicensen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("De eerste brief van Paulus aan de Tessalonicenzen 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nld)", () => {
		const samples = [
			"Eerste Thessalonicenzen 1:1",
			"Eerste Tessalonicenzen 1:1",
			"Eerste Thess 1:1",
			"Eerste Tess 1:1",
			"Eerste Tes 1:1",
			"Eerste. Thessalonicenzen 1:1",
			"Eerste. Tessalonicenzen 1:1",
			"Eerste. Thess 1:1",
			"Eerste. Tess 1:1",
			"Eerste. Tes 1:1",
			"1e Thessalonicenzen 1:1",
			"1e Tessalonicenzen 1:1",
			"1e Thess 1:1",
			"1e Tess 1:1",
			"1e Tes 1:1",
			"1e. Thessalonicenzen 1:1",
			"1e. Tessalonicenzen 1:1",
			"1e. Thess 1:1",
			"1e. Tess 1:1",
			"1e. Tes 1:1",
			"I Thessalonicenzen 1:1",
			"I Tessalonicenzen 1:1",
			"I Thess 1:1",
			"I Tess 1:1",
			"I Tes 1:1",
			"I. Thessalonicenzen 1:1",
			"I. Tessalonicenzen 1:1",
			"I. Thess 1:1",
			"I. Tess 1:1",
			"I. Tes 1:1",
			"1 Thessalonicenzen 1:1",
			"1 Tessalonicenzen 1:1",
			"1 Thess 1:1",
			"1 Tess 1:1",
			"1 Tes 1:1",
			"1. Thessalonicenzen 1:1",
			"1. Tessalonicenzen 1:1",
			"1. Thess 1:1",
			"1. Tess 1:1",
			"1. Tes 1:1",
			"1 Thes 1:1",
			"1Thess 1:1",
			"De Eerste Brief van den Apostel Paulus aan de Thessalonicensen 1:1",
			"De eerste brief van Paulus aan de Tessalonicenzen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nld)", () => {
		assert.equal(p.parse("Tweede Thessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tweede Tessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tweede Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tweede Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tweede Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tweede. Thessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tweede. Tessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tweede. Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tweede. Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tweede. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e Thessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e Tessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e. Thessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e. Tessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e. Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e. Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2e. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalonicenzen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("De Tweede Brief van den Apostel Paulus aan de Thessalonicensen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("De tweede brief van Paulus aan de Tessalonicenzen 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nld)", () => {
		const samples = [
			"Tweede Thessalonicenzen 1:1",
			"Tweede Tessalonicenzen 1:1",
			"Tweede Thess 1:1",
			"Tweede Tess 1:1",
			"Tweede Tes 1:1",
			"Tweede. Thessalonicenzen 1:1",
			"Tweede. Tessalonicenzen 1:1",
			"Tweede. Thess 1:1",
			"Tweede. Tess 1:1",
			"Tweede. Tes 1:1",
			"2e Thessalonicenzen 1:1",
			"2e Tessalonicenzen 1:1",
			"2e Thess 1:1",
			"2e Tess 1:1",
			"2e Tes 1:1",
			"2e. Thessalonicenzen 1:1",
			"2e. Tessalonicenzen 1:1",
			"2e. Thess 1:1",
			"2e. Tess 1:1",
			"2e. Tes 1:1",
			"II Thessalonicenzen 1:1",
			"II Tessalonicenzen 1:1",
			"II Thess 1:1",
			"II Tess 1:1",
			"II Tes 1:1",
			"II. Thessalonicenzen 1:1",
			"II. Tessalonicenzen 1:1",
			"II. Thess 1:1",
			"II. Tess 1:1",
			"II. Tes 1:1",
			"2 Thessalonicenzen 1:1",
			"2 Tessalonicenzen 1:1",
			"2 Thess 1:1",
			"2 Tess 1:1",
			"2 Tes 1:1",
			"2. Thessalonicenzen 1:1",
			"2. Tessalonicenzen 1:1",
			"2. Thess 1:1",
			"2. Tess 1:1",
			"2. Tes 1:1",
			"2 Thes 1:1",
			"2Thess 1:1",
			"De Tweede Brief van den Apostel Paulus aan de Thessalonicensen 1:1",
			"De tweede brief van Paulus aan de Tessalonicenzen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nld)", () => {
		assert.equal(p.parse("Eerste Timotheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Eerste Timoteüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Eerste Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Eerste. Timotheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Eerste. Timoteüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Eerste. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1e Timotheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1e Timoteüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1e Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1e. Timotheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1e. Timoteüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1e. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timotheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timotheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("De Eerste Brief van den Apostel Paulus aan Timotheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("De eerste brief van Paulus aan Timoteüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timótheüs 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nld)", () => {
		const samples = [
			"Eerste Timotheüs 1:1",
			"Eerste Timoteüs 1:1",
			"Eerste Tim 1:1",
			"Eerste. Timotheüs 1:1",
			"Eerste. Timoteüs 1:1",
			"Eerste. Tim 1:1",
			"1e Timotheüs 1:1",
			"1e Timoteüs 1:1",
			"1e Tim 1:1",
			"1e. Timotheüs 1:1",
			"1e. Timoteüs 1:1",
			"1e. Tim 1:1",
			"I Timotheüs 1:1",
			"I Timoteüs 1:1",
			"I Tim 1:1",
			"I. Timotheüs 1:1",
			"I. Timoteüs 1:1",
			"I. Tim 1:1",
			"1 Timotheüs 1:1",
			"1 Timoteüs 1:1",
			"1 Tim 1:1",
			"1. Timotheüs 1:1",
			"1. Timoteüs 1:1",
			"1. Tim 1:1",
			"1Tim 1:1",
			"De Eerste Brief van den Apostel Paulus aan Timotheüs 1:1",
			"De eerste brief van Paulus aan Timoteüs 1:1",
			"1 Timótheüs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nld)", () => {
		assert.equal(p.parse("Tweede Timotheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tweede Timoteüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tweede Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tweede. Timotheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tweede. Timoteüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tweede. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2e Timotheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2e Timoteüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2e Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2e. Timotheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2e. Timoteüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2e. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timotheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timotheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("De Tweede Brief van den Apostel Paulus aan Timotheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("De tweede brief van Paulus aan Timoteüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timótheüs 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nld)", () => {
		const samples = [
			"Tweede Timotheüs 1:1",
			"Tweede Timoteüs 1:1",
			"Tweede Tim 1:1",
			"Tweede. Timotheüs 1:1",
			"Tweede. Timoteüs 1:1",
			"Tweede. Tim 1:1",
			"2e Timotheüs 1:1",
			"2e Timoteüs 1:1",
			"2e Tim 1:1",
			"2e. Timotheüs 1:1",
			"2e. Timoteüs 1:1",
			"2e. Tim 1:1",
			"II Timotheüs 1:1",
			"II Timoteüs 1:1",
			"II Tim 1:1",
			"II. Timotheüs 1:1",
			"II. Timoteüs 1:1",
			"II. Tim 1:1",
			"2 Timotheüs 1:1",
			"2 Timoteüs 1:1",
			"2 Tim 1:1",
			"2. Timotheüs 1:1",
			"2. Timoteüs 1:1",
			"2. Tim 1:1",
			"2Tim 1:1",
			"De Tweede Brief van den Apostel Paulus aan Timotheüs 1:1",
			"De tweede brief van Paulus aan Timoteüs 1:1",
			"2 Timótheüs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nld)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("De Brief van den Apostel Paulus aan Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("De brief van Paulus aan Titus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nld)", () => {
		const samples = [
			"Titus 1:1",
			"Tit 1:1",
			"De Brief van den Apostel Paulus aan Titus 1:1",
			"De brief van Paulus aan Titus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nld)", () => {
		assert.equal(p.parse("Filémon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Film 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("De Brief van den Apostel Paulus aan Filémon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("De brief van Paulus aan Filemon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nld)", () => {
		const samples = [
			"Filémon 1:1",
			"Filemon 1:1",
			"Filem 1:1",
			"Film 1:1",
			"Phlm 1:1",
			"De Brief van den Apostel Paulus aan Filémon 1:1",
			"De brief van Paulus aan Filemon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nld)", () => {
		assert.equal(p.parse("Hebreeën 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("De Brief van den Apostel Paulus aan de Hebreën 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("De brief aan de Hebreeën 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nld)", () => {
		const samples = [
			"Hebreeën 1:1",
			"Hebr 1:1",
			"Heb 1:1",
			"De Brief van den Apostel Paulus aan de Hebreën 1:1",
			"De brief aan de Hebreeën 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nld)", () => {
		assert.equal(p.parse("Jacobus 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakobus 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("De Algemene Brief van den Apostel Jakobus 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("De brief van Jakobus 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nld)", () => {
		const samples = [
			"Jacobus 1:1",
			"Jakobus 1:1",
			"Jak 1:1",
			"Jas 1:1",
			"De Algemene Brief van den Apostel Jakobus 1:1",
			"De brief van Jakobus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nld)", () => {
		assert.equal(p.parse("Eerste Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Eerste Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Eerste Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Eerste. Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Eerste. Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Eerste. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1e Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1e Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1e Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1e. Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1e. Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1e. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("De Eerste Algemene Brief van den Apostel Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("De eerste brief van Petrus 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nld)", () => {
		const samples = [
			"Eerste Petrus 1:1",
			"Eerste Petr 1:1",
			"Eerste Pet 1:1",
			"Eerste. Petrus 1:1",
			"Eerste. Petr 1:1",
			"Eerste. Pet 1:1",
			"1e Petrus 1:1",
			"1e Petr 1:1",
			"1e Pet 1:1",
			"1e. Petrus 1:1",
			"1e. Petr 1:1",
			"1e. Pet 1:1",
			"I Petrus 1:1",
			"I Petr 1:1",
			"I Pet 1:1",
			"I. Petrus 1:1",
			"I. Petr 1:1",
			"I. Pet 1:1",
			"1 Petrus 1:1",
			"1 Petr 1:1",
			"1 Pet 1:1",
			"1. Petrus 1:1",
			"1. Petr 1:1",
			"1. Pet 1:1",
			"1 Pe 1:1",
			"1Pet 1:1",
			"De Eerste Algemene Brief van den Apostel Petrus 1:1",
			"De eerste brief van Petrus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nld)", () => {
		assert.equal(p.parse("Tweede Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Tweede Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Tweede Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Tweede. Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Tweede. Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Tweede. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2e Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2e Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2e Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2e. Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2e. Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2e. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("De Tweede Algemene Brief van den Apostel Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("De tweede brief van Petrus 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nld)", () => {
		const samples = [
			"Tweede Petrus 1:1",
			"Tweede Petr 1:1",
			"Tweede Pet 1:1",
			"Tweede. Petrus 1:1",
			"Tweede. Petr 1:1",
			"Tweede. Pet 1:1",
			"2e Petrus 1:1",
			"2e Petr 1:1",
			"2e Pet 1:1",
			"2e. Petrus 1:1",
			"2e. Petr 1:1",
			"2e. Pet 1:1",
			"II Petrus 1:1",
			"II Petr 1:1",
			"II Pet 1:1",
			"II. Petrus 1:1",
			"II. Petr 1:1",
			"II. Pet 1:1",
			"2 Petrus 1:1",
			"2 Petr 1:1",
			"2 Pet 1:1",
			"2. Petrus 1:1",
			"2. Petr 1:1",
			"2. Pet 1:1",
			"2 Pe 1:1",
			"2Pet 1:1",
			"De Tweede Algemene Brief van den Apostel Petrus 1:1",
			"De tweede brief van Petrus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nld)", () => {
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("De Algemene Brief van den Apostel Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("De brief van Judas 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nld)", () => {
		const samples = [
			"Judas 1:1",
			"Jude 1:1",
			"Jud 1:1",
			"De Algemene Brief van den Apostel Judas 1:1",
			"De brief van Judas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (nld)", () => {
		assert.equal(p.parse("Tobías 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobía 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (nld)", () => {
		const samples = [
			"Tobías 1:1",
			"Tobit 1:1",
			"Tobía 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (nld)", () => {
		assert.equal(p.parse("Judith 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Judit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (nld)", () => {
		const samples = [
			"Judith 1:1",
			"Judit 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (nld)", () => {
		assert.equal(p.parse("Baruch 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (nld)", () => {
		const samples = [
			"Baruch 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (nld)", () => {
		assert.equal(p.parse("Susanna 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (nld)", () => {
		const samples = [
			"Susanna 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (nld)", () => {
		assert.equal(p.parse("Eerste Makkabeeën 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Eerste Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Eerste. Makkabeeën 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Eerste. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1e Makkabeeën 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1e Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1e. Makkabeeën 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1e. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Makkabeeën 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Makkabeeën 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Makkabeeën 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makkabeeën 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (nld)", () => {
		const samples = [
			"Eerste Makkabeeën 1:1",
			"Eerste Mak 1:1",
			"Eerste. Makkabeeën 1:1",
			"Eerste. Mak 1:1",
			"1e Makkabeeën 1:1",
			"1e Mak 1:1",
			"1e. Makkabeeën 1:1",
			"1e. Mak 1:1",
			"I Makkabeeën 1:1",
			"I Mak 1:1",
			"I. Makkabeeën 1:1",
			"I. Mak 1:1",
			"1 Makkabeeën 1:1",
			"1 Mak 1:1",
			"1. Makkabeeën 1:1",
			"1. Mak 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (nld)", () => {
		assert.equal(p.parse("Tweede Makkabeeën 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Tweede Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Tweede. Makkabeeën 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Tweede. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2e Makkabeeën 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2e Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2e. Makkabeeën 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2e. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Makkabeeën 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Makkabeeën 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Makkabeeën 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makkabeeën 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (nld)", () => {
		const samples = [
			"Tweede Makkabeeën 1:1",
			"Tweede Mak 1:1",
			"Tweede. Makkabeeën 1:1",
			"Tweede. Mak 1:1",
			"2e Makkabeeën 1:1",
			"2e Mak 1:1",
			"2e. Makkabeeën 1:1",
			"2e. Mak 1:1",
			"II Makkabeeën 1:1",
			"II Mak 1:1",
			"II. Makkabeeën 1:1",
			"II. Mak 1:1",
			"2 Makkabeeën 1:1",
			"2 Mak 1:1",
			"2. Makkabeeën 1:1",
			"2. Mak 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (nld)", () => {
		assert.equal(p.parse("Derde Makkabeeën 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Derde Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Derde. Makkabeeën 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Derde. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3e Makkabeeën 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3e Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3e. Makkabeeën 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3e. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Makkabeeën 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Makkabeeën 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Makkabeeën 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Makkabeeën 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (nld)", () => {
		const samples = [
			"Derde Makkabeeën 1:1",
			"Derde Mak 1:1",
			"Derde. Makkabeeën 1:1",
			"Derde. Mak 1:1",
			"3e Makkabeeën 1:1",
			"3e Mak 1:1",
			"3e. Makkabeeën 1:1",
			"3e. Mak 1:1",
			"III Makkabeeën 1:1",
			"III Mak 1:1",
			"III. Makkabeeën 1:1",
			"III. Mak 1:1",
			"3 Makkabeeën 1:1",
			"3 Mak 1:1",
			"3. Makkabeeën 1:1",
			"3. Mak 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (nld)", () => {
		assert.equal(p.parse("Vierde Makkabeeën 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Vierde Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Vierde. Makkabeeën 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Vierde. Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Makkabeeën 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Makkabeeën 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Makkabeeën 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Makkabeeën 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (nld)", () => {
		const samples = [
			"Vierde Makkabeeën 1:1",
			"Vierde Mak 1:1",
			"Vierde. Makkabeeën 1:1",
			"Vierde. Mak 1:1",
			"IV Makkabeeën 1:1",
			"IV Mak 1:1",
			"IV. Makkabeeën 1:1",
			"IV. Mak 1:1",
			"4 Makkabeeën 1:1",
			"4 Mak 1:1",
			"4. Makkabeeën 1:1",
			"4. Mak 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek,Ezra (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek,Ezra (nld)", () => {
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek,Ezra (nld)", () => {
		const samples = [
			"Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (nld)", () => {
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
describe("Parser helper should handle chapters (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (nld)", () => {
		assert.equal(p.parse("Titus 1:1, hoofdstukken 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 hoofdstukken 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, hoofdstuk 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 hoofdstuk 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (nld)", () => {
		assert.equal(p.parse("Exod 1:1 verzen 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verzen 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vers 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vers 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vs. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vs. 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vs 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vs 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 v. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm v. 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (nld)", () => {
		assert.equal(p.parse("Exod 1:1 en 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 en 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vgl 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 vgl 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 zie ook 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 zie ook 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (nld)", () => {
		assert.equal(p.parse("Ps 3 opschrift, 4:2, 5:opschrift").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (nld)", () => {
		assert.equal(p.parse("Rev 3en volgende verzen, 4:2en volgende verzen").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (nld)", () => {
		assert.deepEqual(p.parse("Lev 1 (GNB96)").osis_and_translations(), [["Lev.1","GNB96"]]);
		assert.deepEqual(p.parse("Lev 1 (NBG51)").osis_and_translations(), [["Lev.1","NBG51"]]);
		assert.deepEqual(p.parse("Lev 1 (NBV)").osis_and_translations(), [["Lev.1","NBV"]]);
		assert.deepEqual(p.parse("Lev 1 (SV)").osis_and_translations(), [["Lev.1","SV"]]);
		assert.deepEqual(p.parse("Lev 1 (SV77)").osis_and_translations(), [["Lev.1","SV77"]]);
		assert.deepEqual(p.parse("Lev 1 (WV95)").osis_and_translations(), [["Lev.1","WV95"]]);
		assert.deepEqual(p.parse("Lev 1 (NB)").osis_and_translations(), [["Lev.1","NB"]]);
	});
});
describe("Parser helper should handle book ranges (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nld)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johannes - 3 Johannes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johannes – 3 Johannes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johannes — 3 Johannes").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (nld)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (nld)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
