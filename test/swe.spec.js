import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/swe.js";

describe("Localized book John (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (swe)", () => {
		assert.equal(p.parse("Johannes Evangelium 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johannis evangelium 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johannesevangeliet 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (swe)", () => {
		const samples = [
			"Johannes Evangelium 1:1",
			"Johannis evangelium 1:1",
			"Johannesevangeliet 1:1",
			"Johannes 1:1",
			"John 1:1",
			"Joh 1:1",
			"Jh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (swe)", () => {
		assert.equal(p.parse("Första Moseboken 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Första Mosebok 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Första. Moseboken 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Första. Mosebok 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Moseboken 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mosebok 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Moseboken 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mosebok 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mos 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (swe)", () => {
		const samples = [
			"Första Moseboken 1:1",
			"Första Mosebok 1:1",
			"Första. Moseboken 1:1",
			"Första. Mosebok 1:1",
			"1 Moseboken 1:1",
			"1 Mosebok 1:1",
			"1. Moseboken 1:1",
			"1. Mosebok 1:1",
			"Genesis 1:1",
			"1 Mos 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (swe)", () => {
		assert.equal(p.parse("Andra Moseboken 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Andra Mosebok 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Andra. Moseboken 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Andra. Mosebok 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Moseboken 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mosebok 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Moseboken 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mosebok 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mos 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (swe)", () => {
		const samples = [
			"Andra Moseboken 1:1",
			"Andra Mosebok 1:1",
			"Andra. Moseboken 1:1",
			"Andra. Mosebok 1:1",
			"2 Moseboken 1:1",
			"2 Mosebok 1:1",
			"2. Moseboken 1:1",
			"2. Mosebok 1:1",
			"Exodus 1:1",
			"2 Mos 1:1",
			"Exod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (swe)", () => {
		assert.equal(p.parse("Tredje Moseboken 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tredje Mosebok 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tredje. Moseboken 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tredje. Mosebok 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3e Moseboken 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3e Mosebok 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3e. Moseboken 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3e. Mosebok 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Moseboken 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mosebok 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Moseboken 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mosebok 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leviticus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mos 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (swe)", () => {
		const samples = [
			"Tredje Moseboken 1:1",
			"Tredje Mosebok 1:1",
			"Tredje. Moseboken 1:1",
			"Tredje. Mosebok 1:1",
			"3e Moseboken 1:1",
			"3e Mosebok 1:1",
			"3e. Moseboken 1:1",
			"3e. Mosebok 1:1",
			"3 Moseboken 1:1",
			"3 Mosebok 1:1",
			"3. Moseboken 1:1",
			"3. Mosebok 1:1",
			"Leviticus 1:1",
			"3 Mos 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (swe)", () => {
		assert.equal(p.parse("Fjärde Moseboken 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Fjärde Mosebok 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Fjärde. Moseboken 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Fjärde. Mosebok 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Moseboken 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mosebok 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Moseboken 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mosebok 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mos 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (swe)", () => {
		const samples = [
			"Fjärde Moseboken 1:1",
			"Fjärde Mosebok 1:1",
			"Fjärde. Moseboken 1:1",
			"Fjärde. Mosebok 1:1",
			"4 Moseboken 1:1",
			"4 Mosebok 1:1",
			"4. Moseboken 1:1",
			"4. Mosebok 1:1",
			"Numeri 1:1",
			"4 Mos 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (swe)", () => {
		assert.equal(p.parse("Femte Moseboken 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Femte Mosebok 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Femte. Moseboken 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Femte. Mosebok 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Moseboken 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mosebok 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Moseboken 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mosebok 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronomium 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mos 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (swe)", () => {
		const samples = [
			"Femte Moseboken 1:1",
			"Femte Mosebok 1:1",
			"Femte. Moseboken 1:1",
			"Femte. Mosebok 1:1",
			"5 Moseboken 1:1",
			"5 Mosebok 1:1",
			"5. Moseboken 1:1",
			"5. Mosebok 1:1",
			"Deuteronomium 1:1",
			"5 Mos 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (swe)", () => {
		assert.equal(p.parse("Bel och Ormguden 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (swe)", () => {
		const samples = [
			"Bel och Ormguden 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (swe)", () => {
		assert.equal(p.parse("Jesus Syraks vishet 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ecclesiasticus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ben Sira 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Syrak 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Syr 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (swe)", () => {
		const samples = [
			"Jesus Syraks vishet 1:1",
			"Ecclesiasticus 1:1",
			"Ben Sira 1:1",
			"Syrak 1:1",
			"Sir 1:1",
			"Syr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (swe)", () => {
		assert.equal(p.parse("Salomos vishet 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Vishetens bok 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Visheten 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Vish 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (swe)", () => {
		const samples = [
			"Salomos vishet 1:1",
			"Vishetens bok 1:1",
			"Visheten 1:1",
			"Vish 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (swe)", () => {
		assert.equal(p.parse("Klagovisorna 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Klag 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (swe)", () => {
		const samples = [
			"Klagovisorna 1:1",
			"Klag 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (swe)", () => {
		assert.equal(p.parse("Jeremias brev 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Jer br 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (swe)", () => {
		const samples = [
			"Jeremias brev 1:1",
			"Jer br 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (swe)", () => {
		assert.equal(p.parse("Johannes Uppenbarelse 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Johannes apokalyps 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Uppenbarelseboken 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Upp 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (swe)", () => {
		const samples = [
			"Johannes Uppenbarelse 1:1",
			"Johannes apokalyps 1:1",
			"Uppenbarelseboken 1:1",
			"Rev 1:1",
			"Upp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (swe)", () => {
		assert.equal(p.parse("Manasses’ bön 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Manasses bön 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Manasse bön 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Man 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (swe)", () => {
		const samples = [
			"Manasses’ bön 1:1",
			"Manasses bön 1:1",
			"Manasse bön 1:1",
			"PrMan 1:1",
			"Man 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (swe)", () => {
		assert.equal(p.parse("Josua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (swe)", () => {
		const samples = [
			"Josua 1:1",
			"Josh 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (swe)", () => {
		assert.equal(p.parse("Domarboken 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Dom 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (swe)", () => {
		const samples = [
			"Domarboken 1:1",
			"Judg 1:1",
			"Dom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (swe)", () => {
		assert.equal(p.parse("Ruts bok 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (swe)", () => {
		const samples = [
			"Ruts bok 1:1",
			"Ruth 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (swe)", () => {
		assert.equal(p.parse("3 Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Första Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Första. Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Tredje Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Tredje. Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3e Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3e. Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3. Esra 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (swe)", () => {
		const samples = [
			"3 Esra 1:1",
			"1Esd 1:1",
			"Första Esra 1:1",
			"Första. Esra 1:1",
			"1 Esra 1:1",
			"1. Esra 1:1",
			"Tredje Esra 1:1",
			"Tredje. Esra 1:1",
			"3e Esra 1:1",
			"3e. Esra 1:1",
			"3. Esra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (swe)", () => {
		assert.equal(p.parse("4 Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Fjärde Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Fjärde. Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4. Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Andra Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Andra. Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esra 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (swe)", () => {
		const samples = [
			"4 Esra 1:1",
			"2Esd 1:1",
			"Fjärde Esra 1:1",
			"Fjärde. Esra 1:1",
			"4. Esra 1:1",
			"Andra Esra 1:1",
			"Andra. Esra 1:1",
			"2 Esra 1:1",
			"2. Esra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (swe)", () => {
		assert.equal(p.parse("Esra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (swe)", () => {
		const samples = [
			"Esra 1:1",
			"Ezra 1:1",
			"Esr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (swe)", () => {
		assert.equal(p.parse("Jesajas bok 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jesaja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jes 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (swe)", () => {
		const samples = [
			"Jesajas bok 1:1",
			"Jesaja 1:1",
			"Isa 1:1",
			"Jes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (swe)", () => {
		assert.equal(p.parse("Första Samuelsboken 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Första. Samuelsboken 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuelsboken 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelsboken 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (swe)", () => {
		const samples = [
			"Första Samuelsboken 1:1",
			"Första. Samuelsboken 1:1",
			"1 Samuelsboken 1:1",
			"1. Samuelsboken 1:1",
			"1 Sam 1:1",
			"1Sam 1:1",
			"1 Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (swe)", () => {
		assert.equal(p.parse("Andra Samuelsboken 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Andra. Samuelsboken 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuelsboken 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelsboken 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (swe)", () => {
		const samples = [
			"Andra Samuelsboken 1:1",
			"Andra. Samuelsboken 1:1",
			"2 Samuelsboken 1:1",
			"2. Samuelsboken 1:1",
			"2 Sam 1:1",
			"2Sam 1:1",
			"2 Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (swe)", () => {
		assert.equal(p.parse("Första Konungaboken 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Första Kungaboken 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Första. Konungaboken 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Första. Kungaboken 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Konungaboken 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kungaboken 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Konungaboken 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kungaboken 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kung 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (swe)", () => {
		const samples = [
			"Första Konungaboken 1:1",
			"Första Kungaboken 1:1",
			"Första. Konungaboken 1:1",
			"Första. Kungaboken 1:1",
			"1 Konungaboken 1:1",
			"1 Kungaboken 1:1",
			"1. Konungaboken 1:1",
			"1. Kungaboken 1:1",
			"1 Kung 1:1",
			"1 Kon 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (swe)", () => {
		assert.equal(p.parse("Andra Konungaboken 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Andra Kungaboken 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Andra. Konungaboken 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Andra. Kungaboken 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Konungaboken 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kungaboken 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Konungaboken 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kungaboken 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kung 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (swe)", () => {
		const samples = [
			"Andra Konungaboken 1:1",
			"Andra Kungaboken 1:1",
			"Andra. Konungaboken 1:1",
			"Andra. Kungaboken 1:1",
			"2 Konungaboken 1:1",
			"2 Kungaboken 1:1",
			"2. Konungaboken 1:1",
			"2. Kungaboken 1:1",
			"2 Kung 1:1",
			"2 Kon 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (swe)", () => {
		assert.equal(p.parse("Första Krönikeboken 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Första. Krönikeboken 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Krönikeboken 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Krönikeboken 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Krön 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (swe)", () => {
		const samples = [
			"Första Krönikeboken 1:1",
			"Första. Krönikeboken 1:1",
			"1 Krönikeboken 1:1",
			"1. Krönikeboken 1:1",
			"1 Krön 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (swe)", () => {
		assert.equal(p.parse("Andra Krönikeboken 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Andra. Krönikeboken 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Krönikeboken 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Krönikeboken 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Krön 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (swe)", () => {
		const samples = [
			"Andra Krönikeboken 1:1",
			"Andra. Krönikeboken 1:1",
			"2 Krönikeboken 1:1",
			"2. Krönikeboken 1:1",
			"2 Krön 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (swe)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemja 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (swe)", () => {
		const samples = [
			"Nehemia 1:1",
			"Nehemja 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (swe)", () => {
		assert.equal(p.parse("Ester enligt den grekiska texten 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Est gr 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (swe)", () => {
		const samples = [
			"Ester enligt den grekiska texten 1:1",
			"Est gr 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (swe)", () => {
		assert.equal(p.parse("Esters bok 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (swe)", () => {
		const samples = [
			"Esters bok 1:1",
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (swe)", () => {
		assert.equal(p.parse("Jobs bok 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (swe)", () => {
		const samples = [
			"Jobs bok 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (swe)", () => {
		assert.equal(p.parse("Psaltaren 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmen 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (swe)", () => {
		const samples = [
			"Psaltaren 1:1",
			"Psalmen 1:1",
			"Psalm 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (swe)", () => {
		assert.equal(p.parse("Asarias’ bön 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Asarjas’ bön 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Asarias bön 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Asarjas bön 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (swe)", () => {
		const samples = [
			"Asarias’ bön 1:1",
			"Asarjas’ bön 1:1",
			"Asarias bön 1:1",
			"Asarjas bön 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (swe)", () => {
		assert.equal(p.parse("Ordspråksboken 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ords 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ord 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (swe)", () => {
		const samples = [
			"Ordspråksboken 1:1",
			"Ords 1:1",
			"Prov 1:1",
			"Ord 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (swe)", () => {
		assert.equal(p.parse("Predikarens bok 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Predikarboken 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Predikaren 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pred 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (swe)", () => {
		const samples = [
			"Predikarens bok 1:1",
			"Predikarboken 1:1",
			"Predikaren 1:1",
			"Eccl 1:1",
			"Pred 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (swe)", () => {
		assert.equal(p.parse("De tre männens lovsång 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (swe)", () => {
		const samples = [
			"De tre männens lovsång 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (swe)", () => {
		assert.equal(p.parse("Höga visan 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Höga Visan 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hoga v 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Höga V 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Högav 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Höga 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Sångernas Sång 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (swe)", () => {
		const samples = [
			"Höga visan 1:1",
			"Höga Visan 1:1",
			"Hoga v 1:1",
			"Höga V 1:1",
			"Högav 1:1",
			"Höga 1:1",
			"Song 1:1",
			"Sångernas Sång 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (swe)", () => {
		assert.equal(p.parse("Jeremias 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (swe)", () => {
		const samples = [
			"Jeremias 1:1",
			"Jeremia 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (swe)", () => {
		assert.equal(p.parse("Hesekiels bok 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hesekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hes 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (swe)", () => {
		const samples = [
			"Hesekiels bok 1:1",
			"Hesekiel 1:1",
			"Ezek 1:1",
			"Hes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (swe)", () => {
		assert.equal(p.parse("Daniels bok 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (swe)", () => {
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
describe("Localized book Hos (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (swe)", () => {
		assert.equal(p.parse("Hoseas bok 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (swe)", () => {
		const samples = [
			"Hoseas bok 1:1",
			"Hosea 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (swe)", () => {
		assert.equal(p.parse("Joels bok 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (swe)", () => {
		const samples = [
			"Joels bok 1:1",
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (swe)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (swe)", () => {
		const samples = [
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (swe)", () => {
		assert.equal(p.parse("Obadjas bok 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadja 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (swe)", () => {
		const samples = [
			"Obadjas bok 1:1",
			"Obadja 1:1",
			"Obad 1:1",
			"Ob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (swe)", () => {
		assert.equal(p.parse("Jonas bok 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona bok 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (swe)", () => {
		const samples = [
			"Jonas bok 1:1",
			"Jona bok 1:1",
			"Jonah 1:1",
			"Jona 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (swe)", () => {
		assert.equal(p.parse("Mikas bok 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mik 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (swe)", () => {
		const samples = [
			"Mikas bok 1:1",
			"Mika 1:1",
			"Mic 1:1",
			"Mik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (swe)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (swe)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (swe)", () => {
		assert.equal(p.parse("Habackuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (swe)", () => {
		const samples = [
			"Habackuk 1:1",
			"Habakuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (swe)", () => {
		assert.equal(p.parse("Sefanjas bok 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefanias 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefanja 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (swe)", () => {
		const samples = [
			"Sefanjas bok 1:1",
			"Zefanias 1:1",
			"Sefanja 1:1",
			"Zeph 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (swe)", () => {
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haggaj 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagg 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (swe)", () => {
		const samples = [
			"Haggai 1:1",
			"Haggaj 1:1",
			"Hagg 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (swe)", () => {
		assert.equal(p.parse("Sakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sakarja 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (swe)", () => {
		const samples = [
			"Sakaria 1:1",
			"Sakarja 1:1",
			"Zech 1:1",
			"Sak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (swe)", () => {
		assert.equal(p.parse("Malakias 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (swe)", () => {
		const samples = [
			"Malakias 1:1",
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (swe)", () => {
		assert.equal(p.parse("Mattei evangelium 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matteusevangeliet 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matteus 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matteus Evangelium 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (swe)", () => {
		const samples = [
			"Mattei evangelium 1:1",
			"Matteusevangeliet 1:1",
			"Matteus 1:1",
			"Matt 1:1",
			"Mt 1:1",
			"Matteus Evangelium 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (swe)", () => {
		assert.equal(p.parse("Markus evangelium 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markusevangeliet 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (swe)", () => {
		const samples = [
			"Markus evangelium 1:1",
			"Markusevangeliet 1:1",
			"Markus 1:1",
			"Mark 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (swe)", () => {
		assert.equal(p.parse("Lukas evangelium 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukasevangeliet 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (swe)", () => {
		const samples = [
			"Lukas evangelium 1:1",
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
describe("Localized book 1John (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (swe)", () => {
		assert.equal(p.parse("Första Johannesbrevet 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Första. Johannesbrevet 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johannesbrevet 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johannesbrevet 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Johannes första brev 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (swe)", () => {
		const samples = [
			"Första Johannesbrevet 1:1",
			"Första. Johannesbrevet 1:1",
			"1 Johannesbrevet 1:1",
			"1. Johannesbrevet 1:1",
			"Johannes första brev 1:1",
			"1 Joh 1:1",
			"1John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (swe)", () => {
		assert.equal(p.parse("Andra Johannesbrevet 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Andra. Johannesbrevet 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johannesbrevet 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johannesbrevet 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Johannes andra brev 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (swe)", () => {
		const samples = [
			"Andra Johannesbrevet 1:1",
			"Andra. Johannesbrevet 1:1",
			"2 Johannesbrevet 1:1",
			"2. Johannesbrevet 1:1",
			"Johannes andra brev 1:1",
			"2 Joh 1:1",
			"2John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (swe)", () => {
		assert.equal(p.parse("Tredje Johannesbrevet 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tredje. Johannesbrevet 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3e Johannesbrevet 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3e. Johannesbrevet 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johannesbrevet 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johannesbrevet 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Johannes tredje brev 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (swe)", () => {
		const samples = [
			"Tredje Johannesbrevet 1:1",
			"Tredje. Johannesbrevet 1:1",
			"3e Johannesbrevet 1:1",
			"3e. Johannesbrevet 1:1",
			"3 Johannesbrevet 1:1",
			"3. Johannesbrevet 1:1",
			"Johannes tredje brev 1:1",
			"3 Joh 1:1",
			"3John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (swe)", () => {
		assert.equal(p.parse("Apostlagärningarna 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apg 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (swe)", () => {
		const samples = [
			"Apostlagärningarna 1:1",
			"Acts 1:1",
			"Apg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (swe)", () => {
		assert.equal(p.parse("Romarbrevet 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (swe)", () => {
		const samples = [
			"Romarbrevet 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (swe)", () => {
		assert.equal(p.parse("Första Korinthierbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Första Korintierbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Första Korintherbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Första Korinterbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Första. Korinthierbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Första. Korintierbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Första. Korintherbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Första. Korinterbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinthierbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintierbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintherbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinterbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinthierbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintierbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintherbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinterbrevet 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (swe)", () => {
		const samples = [
			"Första Korinthierbrevet 1:1",
			"Första Korintierbrevet 1:1",
			"Första Korintherbrevet 1:1",
			"Första Korinterbrevet 1:1",
			"Första. Korinthierbrevet 1:1",
			"Första. Korintierbrevet 1:1",
			"Första. Korintherbrevet 1:1",
			"Första. Korinterbrevet 1:1",
			"1 Korinthierbrevet 1:1",
			"1 Korintierbrevet 1:1",
			"1 Korintherbrevet 1:1",
			"1 Korinterbrevet 1:1",
			"1. Korinthierbrevet 1:1",
			"1. Korintierbrevet 1:1",
			"1. Korintherbrevet 1:1",
			"1. Korinterbrevet 1:1",
			"1 Kor 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (swe)", () => {
		assert.equal(p.parse("Andra Korinthierbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andra Korintierbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andra Korintherbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andra Korinterbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andra. Korinthierbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andra. Korintierbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andra. Korintherbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Andra. Korinterbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinthierbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintierbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintherbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinterbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinthierbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintierbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintherbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinterbrevet 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (swe)", () => {
		const samples = [
			"Andra Korinthierbrevet 1:1",
			"Andra Korintierbrevet 1:1",
			"Andra Korintherbrevet 1:1",
			"Andra Korinterbrevet 1:1",
			"Andra. Korinthierbrevet 1:1",
			"Andra. Korintierbrevet 1:1",
			"Andra. Korintherbrevet 1:1",
			"Andra. Korinterbrevet 1:1",
			"2 Korinthierbrevet 1:1",
			"2 Korintierbrevet 1:1",
			"2 Korintherbrevet 1:1",
			"2 Korinterbrevet 1:1",
			"2. Korinthierbrevet 1:1",
			"2. Korintierbrevet 1:1",
			"2. Korintherbrevet 1:1",
			"2. Korinterbrevet 1:1",
			"2 Kor 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (swe)", () => {
		assert.equal(p.parse("Galaterbrefvet 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaterbrevet 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (swe)", () => {
		const samples = [
			"Galaterbrefvet 1:1",
			"Galaterbrevet 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (swe)", () => {
		assert.equal(p.parse("Efesierbrevet 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeserbrevet 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (swe)", () => {
		const samples = [
			"Efesierbrevet 1:1",
			"Efeserbrevet 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (swe)", () => {
		assert.equal(p.parse("Filipperbrevet 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (swe)", () => {
		const samples = [
			"Filipperbrevet 1:1",
			"Phil 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (swe)", () => {
		assert.equal(p.parse("Kolosserbrevet 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (swe)", () => {
		const samples = [
			"Kolosserbrevet 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (swe)", () => {
		assert.equal(p.parse("Första Thessalonikerbrevet 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Första Tessalonikerbrevet 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Första. Thessalonikerbrevet 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Första. Tessalonikerbrevet 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessalonikerbrevet 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tessalonikerbrevet 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonikerbrevet 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalonikerbrevet 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessalonikerbreve 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (swe)", () => {
		const samples = [
			"Första Thessalonikerbrevet 1:1",
			"Första Tessalonikerbrevet 1:1",
			"Första. Thessalonikerbrevet 1:1",
			"Första. Tessalonikerbrevet 1:1",
			"1 Thessalonikerbrevet 1:1",
			"1 Tessalonikerbrevet 1:1",
			"1. Thessalonikerbrevet 1:1",
			"1. Tessalonikerbrevet 1:1",
			"1 Thess 1:1",
			"1 Tess 1:1",
			"1Thess 1:1",
			"1 Thessalonikerbreve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (swe)", () => {
		assert.equal(p.parse("Andra Thessalonikerbrevet 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Andra Tessalonikerbrevet 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Andra. Thessalonikerbrevet 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Andra. Tessalonikerbrevet 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessalonikerbrevet 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessalonikerbrevet 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonikerbrevet 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalonikerbrevet 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessalonikerbreve 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (swe)", () => {
		const samples = [
			"Andra Thessalonikerbrevet 1:1",
			"Andra Tessalonikerbrevet 1:1",
			"Andra. Thessalonikerbrevet 1:1",
			"Andra. Tessalonikerbrevet 1:1",
			"2 Thessalonikerbrevet 1:1",
			"2 Tessalonikerbrevet 1:1",
			"2. Thessalonikerbrevet 1:1",
			"2. Tessalonikerbrevet 1:1",
			"2 Thess 1:1",
			"2 Tess 1:1",
			"2Thess 1:1",
			"2 Thessalonikerbreve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (swe)", () => {
		assert.equal(p.parse("Första Timotheosbrevet 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Första Timoteusbrevet 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Första. Timotheosbrevet 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Första. Timoteusbrevet 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotheosbrevet 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteusbrevet 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotheosbrevet 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteusbrevet 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (swe)", () => {
		const samples = [
			"Första Timotheosbrevet 1:1",
			"Första Timoteusbrevet 1:1",
			"Första. Timotheosbrevet 1:1",
			"Första. Timoteusbrevet 1:1",
			"1 Timotheosbrevet 1:1",
			"1 Timoteusbrevet 1:1",
			"1. Timotheosbrevet 1:1",
			"1. Timoteusbrevet 1:1",
			"1 Tim 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (swe)", () => {
		assert.equal(p.parse("Andra Timotheosbrevet 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Andra Timoteusbrevet 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Andra. Timotheosbrevet 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Andra. Timoteusbrevet 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotheosbrevet 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteusbrevet 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotheosbrevet 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteusbrevet 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (swe)", () => {
		const samples = [
			"Andra Timotheosbrevet 1:1",
			"Andra Timoteusbrevet 1:1",
			"Andra. Timotheosbrevet 1:1",
			"Andra. Timoteusbrevet 1:1",
			"2 Timotheosbrevet 1:1",
			"2 Timoteusbrevet 1:1",
			"2. Timotheosbrevet 1:1",
			"2. Timoteusbrevet 1:1",
			"2 Tim 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (swe)", () => {
		assert.equal(p.parse("Brevet till Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titusbrevet 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (swe)", () => {
		const samples = [
			"Brevet till Titus 1:1",
			"Titusbrevet 1:1",
			"Titus 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (swe)", () => {
		assert.equal(p.parse("Brevet till Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonbrevet 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Till Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (swe)", () => {
		const samples = [
			"Brevet till Filemon 1:1",
			"Filemonbrevet 1:1",
			"Till Filemon 1:1",
			"Filem 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (swe)", () => {
		assert.equal(p.parse("Hebreerbrevet 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebréerbrevet 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (swe)", () => {
		const samples = [
			"Hebreerbrevet 1:1",
			"Hebréerbrevet 1:1",
			"Hebr 1:1",
			"Ebr 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (swe)", () => {
		assert.equal(p.parse("Jakobs epistel 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakobsbrevet 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakobs brev 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (swe)", () => {
		const samples = [
			"Jakobs epistel 1:1",
			"Jakobsbrevet 1:1",
			"Jakobs brev 1:1",
			"Jakob 1:1",
			"Jak 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (swe)", () => {
		assert.equal(p.parse("Första Petrusbrevet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Första. Petrusbrevet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petrusbrevet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrusbrevet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Petrus första brev 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (swe)", () => {
		const samples = [
			"Första Petrusbrevet 1:1",
			"Första. Petrusbrevet 1:1",
			"1 Petrusbrevet 1:1",
			"1. Petrusbrevet 1:1",
			"Petrus första brev 1:1",
			"1 Petr 1:1",
			"1 Pet 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (swe)", () => {
		assert.equal(p.parse("Andra Petrusbrevet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Andra. Petrusbrevet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petrusbrevet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrusbrevet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Petrus andra brev 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (swe)", () => {
		const samples = [
			"Andra Petrusbrevet 1:1",
			"Andra. Petrusbrevet 1:1",
			"2 Petrusbrevet 1:1",
			"2. Petrusbrevet 1:1",
			"Petrus andra brev 1:1",
			"2 Petr 1:1",
			"2 Pet 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (swe)", () => {
		assert.equal(p.parse("Judas epistel 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judasbrevet 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judas brev 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (swe)", () => {
		const samples = [
			"Judas epistel 1:1",
			"Judasbrevet 1:1",
			"Judas brev 1:1",
			"Judas 1:1",
			"Jude 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (swe)", () => {
		assert.equal(p.parse("Tobits bok 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (swe)", () => {
		const samples = [
			"Tobits bok 1:1",
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (swe)", () => {
		assert.equal(p.parse("Judit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (swe)", () => {
		const samples = [
			"Judit 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (swe)", () => {
		assert.equal(p.parse("Baruks bok 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruk 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (swe)", () => {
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
describe("Localized book Sus (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (swe)", () => {
		assert.equal(p.parse("Susanna i badet 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susanna 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (swe)", () => {
		const samples = [
			"Susanna i badet 1:1",
			"Susanna 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (swe)", () => {
		assert.equal(p.parse("Första Mackabeerboken 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Första Mackabéerboken 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Första. Mackabeerboken 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Första. Mackabéerboken 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mackabeerboken 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mackabéerboken 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mackabeerboken 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mackabéerboken 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mack 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (swe)", () => {
		const samples = [
			"Första Mackabeerboken 1:1",
			"Första Mackabéerboken 1:1",
			"Första. Mackabeerboken 1:1",
			"Första. Mackabéerboken 1:1",
			"1 Mackabeerboken 1:1",
			"1 Mackabéerboken 1:1",
			"1. Mackabeerboken 1:1",
			"1. Mackabéerboken 1:1",
			"1 Mack 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (swe)", () => {
		assert.equal(p.parse("Andra Mackabeerboken 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Andra Mackabéerboken 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Andra. Mackabeerboken 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Andra. Mackabéerboken 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mackabeerboken 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mackabéerboken 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mackabeerboken 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mackabéerboken 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mack 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (swe)", () => {
		const samples = [
			"Andra Mackabeerboken 1:1",
			"Andra Mackabéerboken 1:1",
			"Andra. Mackabeerboken 1:1",
			"Andra. Mackabéerboken 1:1",
			"2 Mackabeerboken 1:1",
			"2 Mackabéerboken 1:1",
			"2. Mackabeerboken 1:1",
			"2. Mackabéerboken 1:1",
			"2 Mack 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (swe)", () => {
		assert.equal(p.parse("Tredje Mackabeerboken 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tredje Mackabéerboken 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tredje. Mackabeerboken 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Tredje. Mackabéerboken 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3e Mackabeerboken 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3e Mackabéerboken 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3e. Mackabeerboken 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3e. Mackabéerboken 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mackabeerboken 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mackabéerboken 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Mackabeerboken 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Mackabéerboken 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mack 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (swe)", () => {
		const samples = [
			"Tredje Mackabeerboken 1:1",
			"Tredje Mackabéerboken 1:1",
			"Tredje. Mackabeerboken 1:1",
			"Tredje. Mackabéerboken 1:1",
			"3e Mackabeerboken 1:1",
			"3e Mackabéerboken 1:1",
			"3e. Mackabeerboken 1:1",
			"3e. Mackabéerboken 1:1",
			"3 Mackabeerboken 1:1",
			"3 Mackabéerboken 1:1",
			"3. Mackabeerboken 1:1",
			"3. Mackabéerboken 1:1",
			"3 Mack 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (swe)", () => {
		assert.equal(p.parse("Fjärde Mackabeerboken 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Fjärde Mackabéerboken 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Fjärde. Mackabeerboken 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Fjärde. Mackabéerboken 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mackabeerboken 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mackabéerboken 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Mackabeerboken 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Mackabéerboken 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mack 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (swe)", () => {
		const samples = [
			"Fjärde Mackabeerboken 1:1",
			"Fjärde Mackabéerboken 1:1",
			"Fjärde. Mackabeerboken 1:1",
			"Fjärde. Mackabéerboken 1:1",
			"4 Mackabeerboken 1:1",
			"4 Mackabéerboken 1:1",
			"4. Mackabeerboken 1:1",
			"4. Mackabéerboken 1:1",
			"4 Mack 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (swe)", () => {
		assert.equal(p.parse("Titus 1:1 till 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1till2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 till 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (swe)", () => {
		assert.equal(p.parse("Titus 1:1, kapitlen 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitlen 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapitlet 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitlet 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kapitel 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kapitel 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kap. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kap. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, kap 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 kap 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (swe)", () => {
		assert.equal(p.parse("Exod 1:1 verser 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verser 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 v. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm v. 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 v 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm v 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (swe)", () => {
		assert.equal(p.parse("Exod 1:1 och 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 och 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 jfr. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 jfr. 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 jfr 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 jfr 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (swe)", () => {
		assert.equal(p.parse("Ps 3 rubrik, 4:2, 5:rubrik").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (swe)", () => {
		assert.equal(p.parse("Rev 3ff., 4:2ff.").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
		assert.equal(p.parse("Rev 3f., 4:2f.").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
		assert.equal(p.parse("Rev 3f, 4:2f").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (swe)", () => {
		assert.deepEqual(p.parse("Lev 1 (B2000)").osis_and_translations(), [["Lev.1","B2000"]]);
		assert.deepEqual(p.parse("Lev 1 (SFB)").osis_and_translations(), [["Lev.1","SFB"]]);
		assert.deepEqual(p.parse("Lev 1 (B1917)").osis_and_translations(), [["Lev.1","B1917"]]);
		assert.deepEqual(p.parse("Lev 1 (SFB15)").osis_and_translations(), [["Lev.1","SFB15"]]);
	});
});
describe("Parser helper should handle book ranges (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (swe)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Första Johannesbrevet till Tredje Johannesbrevet").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (swe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (swe)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
