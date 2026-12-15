import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/wls.js";

describe("Localized book Gen (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (wls)", () => {
		assert.equal(p.parse("Senesi 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (wls)", () => {
		const samples = [
			"Senesi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (wls)", () => {
		assert.equal(p.parse("Ekesote 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (wls)", () => {
		const samples = [
			"Ekesote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (wls)", () => {
		assert.equal(p.parse("Levitiko 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (wls)", () => {
		const samples = [
			"Levitiko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (wls)", () => {
		assert.equal(p.parse("Numelo 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (wls)", () => {
		const samples = [
			"Numelo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (wls)", () => {
		assert.equal(p.parse("Tagi laulau a Selemia 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (wls)", () => {
		const samples = [
			"Tagi laulau a Selemia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (wls)", () => {
		assert.equal(p.parse("Apokalipisi 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (wls)", () => {
		const samples = [
			"Apokalipisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (wls)", () => {
		assert.equal(p.parse("Tetelonome 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (wls)", () => {
		const samples = [
			"Tetelonome 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (wls)", () => {
		assert.equal(p.parse("Sosue 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (wls)", () => {
		const samples = [
			"Sosue 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (wls)", () => {
		assert.equal(p.parse("Tui Fakamaau 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (wls)", () => {
		const samples = [
			"Tui Fakamaau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (wls)", () => {
		assert.equal(p.parse("Lute 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (wls)", () => {
		const samples = [
			"Lute 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (wls)", () => {
		assert.equal(p.parse("Esaia 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (wls)", () => {
		const samples = [
			"Esaia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (wls)", () => {
		assert.equal(p.parse("1 Tohi A Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Tohi A Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Uluaki Tohi A Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Uluaki. Tohi A Samuele 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (wls)", () => {
		const samples = [
			"1 Tohi A Samuele 1:1",
			"1. Tohi A Samuele 1:1",
			"Uluaki Tohi A Samuele 1:1",
			"Uluaki. Tohi A Samuele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (wls)", () => {
		assert.equal(p.parse("2 Tohi A Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Tohi A Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Lua Tohi A Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Lua. Tohi A Samuele 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (wls)", () => {
		const samples = [
			"2 Tohi A Samuele 1:1",
			"2. Tohi A Samuele 1:1",
			"Lua Tohi A Samuele 1:1",
			"Lua. Tohi A Samuele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (wls)", () => {
		assert.equal(p.parse("1 Hau 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Hau 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Uluaki Hau 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Uluaki. Hau 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (wls)", () => {
		const samples = [
			"1 Hau 1:1",
			"1. Hau 1:1",
			"Uluaki Hau 1:1",
			"Uluaki. Hau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (wls)", () => {
		assert.equal(p.parse("2 Hau 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Hau 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Lua Hau 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Lua. Hau 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (wls)", () => {
		const samples = [
			"2 Hau 1:1",
			"2. Hau 1:1",
			"Lua Hau 1:1",
			"Lua. Hau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (wls)", () => {
		assert.equal(p.parse("1 Koloniko 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Koloniko 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Uluaki Koloniko 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Uluaki. Koloniko 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (wls)", () => {
		const samples = [
			"1 Koloniko 1:1",
			"1. Koloniko 1:1",
			"Uluaki Koloniko 1:1",
			"Uluaki. Koloniko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (wls)", () => {
		assert.equal(p.parse("2 Koloniko 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Koloniko 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Lua Koloniko 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Lua. Koloniko 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (wls)", () => {
		const samples = [
			"2 Koloniko 1:1",
			"2. Koloniko 1:1",
			"Lua Koloniko 1:1",
			"Lua. Koloniko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (wls)", () => {
		assert.equal(p.parse("Esetalasi 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (wls)", () => {
		const samples = [
			"Esetalasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (wls)", () => {
		assert.equal(p.parse("Neemia 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (wls)", () => {
		const samples = [
			"Neemia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (wls)", () => {
		assert.equal(p.parse("Esitele 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (wls)", () => {
		const samples = [
			"Esitele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (wls)", () => {
		assert.equal(p.parse("Sopo 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (wls)", () => {
		const samples = [
			"Sopo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (wls)", () => {
		assert.equal(p.parse("Pesalemo 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (wls)", () => {
		const samples = [
			"Pesalemo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (wls)", () => {
		assert.equal(p.parse("Taaga Lea 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (wls)", () => {
		const samples = [
			"Taaga Lea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (wls)", () => {
		assert.equal(p.parse("Ekelesiasi 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (wls)", () => {
		const samples = [
			"Ekelesiasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (wls)", () => {
		assert.equal(p.parse("Katiko O Te U Katiko 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (wls)", () => {
		const samples = [
			"Katiko O Te U Katiko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (wls)", () => {
		assert.equal(p.parse("Selemia 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (wls)", () => {
		const samples = [
			"Selemia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (wls)", () => {
		assert.equal(p.parse("Esekiele 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (wls)", () => {
		const samples = [
			"Esekiele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (wls)", () => {
		assert.equal(p.parse("Taniela 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (wls)", () => {
		const samples = [
			"Taniela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (wls)", () => {
		assert.equal(p.parse("Oseo 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (wls)", () => {
		const samples = [
			"Oseo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (wls)", () => {
		assert.equal(p.parse("Soele 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (wls)", () => {
		const samples = [
			"Soele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (wls)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (wls)", () => {
		const samples = [
			"Amosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (wls)", () => {
		assert.equal(p.parse("Apetiasi 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (wls)", () => {
		const samples = [
			"Apetiasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (wls)", () => {
		assert.equal(p.parse("Sonasi 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (wls)", () => {
		const samples = [
			"Sonasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (wls)", () => {
		assert.equal(p.parse("Mikea 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (wls)", () => {
		const samples = [
			"Mikea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (wls)", () => {
		assert.equal(p.parse("Naume 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (wls)", () => {
		const samples = [
			"Naume 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (wls)", () => {
		assert.equal(p.parse("Hapakuke 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (wls)", () => {
		const samples = [
			"Hapakuke 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (wls)", () => {
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (wls)", () => {
		const samples = [
			"Sofoni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (wls)", () => {
		assert.equal(p.parse("Akeseo 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (wls)", () => {
		const samples = [
			"Akeseo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (wls)", () => {
		assert.equal(p.parse("Sakalia 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (wls)", () => {
		const samples = [
			"Sakalia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (wls)", () => {
		assert.equal(p.parse("Malakia 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (wls)", () => {
		const samples = [
			"Malakia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (wls)", () => {
		assert.equal(p.parse("Evaselio A Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (wls)", () => {
		const samples = [
			"Evaselio A Mateo 1:1",
			"Mateo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (wls)", () => {
		assert.equal(p.parse("Evaselio A Maleko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maleko 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (wls)", () => {
		const samples = [
			"Evaselio A Maleko 1:1",
			"Maleko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (wls)", () => {
		assert.equal(p.parse("Evaselio A Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (wls)", () => {
		const samples = [
			"Evaselio A Luka 1:1",
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (wls)", () => {
		assert.equal(p.parse("1 Tohi A Soane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Tohi A Soane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Uluaki Tohi A Soane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Uluaki. Tohi A Soane 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (wls)", () => {
		const samples = [
			"1 Tohi A Soane 1:1",
			"1. Tohi A Soane 1:1",
			"Uluaki Tohi A Soane 1:1",
			"Uluaki. Tohi A Soane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (wls)", () => {
		assert.equal(p.parse("2 Tohi A Soane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Tohi A Soane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Lua Tohi A Soane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Lua. Tohi A Soane 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (wls)", () => {
		const samples = [
			"2 Tohi A Soane 1:1",
			"2. Tohi A Soane 1:1",
			"Lua Tohi A Soane 1:1",
			"Lua. Tohi A Soane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (wls)", () => {
		assert.equal(p.parse("Tolu Tohi A Soane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Tolu. Tohi A Soane 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (wls)", () => {
		const samples = [
			"Tolu Tohi A Soane 1:1",
			"Tolu. Tohi A Soane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (wls)", () => {
		assert.equal(p.parse("Evaselio A Soane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Soane 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (wls)", () => {
		const samples = [
			"Evaselio A Soane 1:1",
			"Soane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (wls)", () => {
		assert.equal(p.parse("Tohi Gaue A Te Kau Apositolo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tohi Gaue 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (wls)", () => {
		const samples = [
			"Tohi Gaue A Te Kau Apositolo 1:1",
			"Tohi Gaue 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (wls)", () => {
		assert.equal(p.parse("Tohi a Paulo ki te kau Loma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Loma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (wls)", () => {
		const samples = [
			"Tohi a Paulo ki te kau Loma 1:1",
			"Loma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (wls)", () => {
		assert.equal(p.parse("1 tohi a Paulo ki te kau Kolinito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kolinito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. tohi a Paulo ki te kau Kolinito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolinito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Uluaki tohi a Paulo ki te kau Kolinito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Uluaki Kolinito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Uluaki. tohi a Paulo ki te kau Kolinito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Uluaki. Kolinito 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (wls)", () => {
		const samples = [
			"1 tohi a Paulo ki te kau Kolinito 1:1",
			"1 Kolinito 1:1",
			"1. tohi a Paulo ki te kau Kolinito 1:1",
			"1. Kolinito 1:1",
			"Uluaki tohi a Paulo ki te kau Kolinito 1:1",
			"Uluaki Kolinito 1:1",
			"Uluaki. tohi a Paulo ki te kau Kolinito 1:1",
			"Uluaki. Kolinito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (wls)", () => {
		assert.equal(p.parse("2 tohi a Paulo ki te kau Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. tohi a Paulo ki te kau Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Lua tohi a Paulo ki te kau Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Lua Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Lua. tohi a Paulo ki te kau Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Lua. Kolinito 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (wls)", () => {
		const samples = [
			"2 tohi a Paulo ki te kau Kolinito 1:1",
			"2 Kolinito 1:1",
			"2. tohi a Paulo ki te kau Kolinito 1:1",
			"2. Kolinito 1:1",
			"Lua tohi a Paulo ki te kau Kolinito 1:1",
			"Lua Kolinito 1:1",
			"Lua. tohi a Paulo ki te kau Kolinito 1:1",
			"Lua. Kolinito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (wls)", () => {
		assert.equal(p.parse("Tohi a Paulo ki te kau Kolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolose 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (wls)", () => {
		const samples = [
			"Tohi a Paulo ki te kau Kolose 1:1",
			"Kolose 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (wls)", () => {
		assert.equal(p.parse("Tohi a Paulo ki te kau Kalate 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kalate 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (wls)", () => {
		const samples = [
			"Tohi a Paulo ki te kau Kalate 1:1",
			"Kalate 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (wls)", () => {
		assert.equal(p.parse("Tohi a Paulo ki te kau Efeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (wls)", () => {
		const samples = [
			"Tohi a Paulo ki te kau Efeso 1:1",
			"Efeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (wls)", () => {
		assert.equal(p.parse("Tohi a Paulo ki te kau Filipe 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipe 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (wls)", () => {
		const samples = [
			"Tohi a Paulo ki te kau Filipe 1:1",
			"Filipe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (wls)", () => {
		assert.equal(p.parse("1 tohi a Paulo ki te kau Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. tohi a Paulo ki te kau Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Uluaki tohi a Paulo ki te kau Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Uluaki Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Uluaki. tohi a Paulo ki te kau Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Uluaki. Tesalonika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (wls)", () => {
		const samples = [
			"1 tohi a Paulo ki te kau Tesalonika 1:1",
			"1 Tesalonika 1:1",
			"1. tohi a Paulo ki te kau Tesalonika 1:1",
			"1. Tesalonika 1:1",
			"Uluaki tohi a Paulo ki te kau Tesalonika 1:1",
			"Uluaki Tesalonika 1:1",
			"Uluaki. tohi a Paulo ki te kau Tesalonika 1:1",
			"Uluaki. Tesalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (wls)", () => {
		assert.equal(p.parse("2 tohi a Paulo ki te kau Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. tohi a Paulo ki te kau Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Lua tohi a Paulo ki te kau Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Lua Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Lua. tohi a Paulo ki te kau Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Lua. Tesalonika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (wls)", () => {
		const samples = [
			"2 tohi a Paulo ki te kau Tesalonika 1:1",
			"2 Tesalonika 1:1",
			"2. tohi a Paulo ki te kau Tesalonika 1:1",
			"2. Tesalonika 1:1",
			"Lua tohi a Paulo ki te kau Tesalonika 1:1",
			"Lua Tesalonika 1:1",
			"Lua. tohi a Paulo ki te kau Tesalonika 1:1",
			"Lua. Tesalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (wls)", () => {
		assert.equal(p.parse("1 tohi a Paulo kia Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. tohi a Paulo kia Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Uluaki tohi a Paulo kia Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Uluaki Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Uluaki. tohi a Paulo kia Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Uluaki. Timoteo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (wls)", () => {
		const samples = [
			"1 tohi a Paulo kia Timoteo 1:1",
			"1 Timoteo 1:1",
			"1. tohi a Paulo kia Timoteo 1:1",
			"1. Timoteo 1:1",
			"Uluaki tohi a Paulo kia Timoteo 1:1",
			"Uluaki Timoteo 1:1",
			"Uluaki. tohi a Paulo kia Timoteo 1:1",
			"Uluaki. Timoteo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (wls)", () => {
		assert.equal(p.parse("2 tohi a Paulo kia Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. tohi a Paulo kia Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Lua tohi a Paulo kia Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Lua Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Lua. tohi a Paulo kia Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Lua. Timoteo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (wls)", () => {
		const samples = [
			"2 tohi a Paulo kia Timoteo 1:1",
			"2 Timoteo 1:1",
			"2. tohi a Paulo kia Timoteo 1:1",
			"2. Timoteo 1:1",
			"Lua tohi a Paulo kia Timoteo 1:1",
			"Lua Timoteo 1:1",
			"Lua. tohi a Paulo kia Timoteo 1:1",
			"Lua. Timoteo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (wls)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (wls)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (wls)", () => {
		assert.equal(p.parse("Filemo 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (wls)", () => {
		const samples = [
			"Filemo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (wls)", () => {
		assert.equal(p.parse("Tohi ki te kau Hepeleo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hepeleo 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (wls)", () => {
		const samples = [
			"Tohi ki te kau Hepeleo 1:1",
			"Hepeleo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (wls)", () => {
		assert.equal(p.parse("Tohi A Sakopo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (wls)", () => {
		const samples = [
			"Tohi A Sakopo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (wls)", () => {
		assert.equal(p.parse("1 Tohi A Petelo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Tohi A Petelo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Uluaki Tohi A Petelo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Uluaki. Tohi A Petelo 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (wls)", () => {
		const samples = [
			"1 Tohi A Petelo 1:1",
			"1. Tohi A Petelo 1:1",
			"Uluaki Tohi A Petelo 1:1",
			"Uluaki. Tohi A Petelo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (wls)", () => {
		assert.equal(p.parse("2 Tohi A Petelo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Tohi A Petelo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Lua Tohi A Petelo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Lua. Tohi A Petelo 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (wls)", () => {
		const samples = [
			"2 Tohi A Petelo 1:1",
			"2. Tohi A Petelo 1:1",
			"Lua Tohi A Petelo 1:1",
			"Lua. Tohi A Petelo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (wls)", () => {
		assert.equal(p.parse("Tohi A Suta 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (wls)", () => {
		const samples = [
			"Tohi A Suta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (wls)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (wls)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Tohi A Soane - Tolu Tohi A Soane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Tohi A Soane – Tolu Tohi A Soane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Tohi A Soane — Tolu Tohi A Soane").osis(), "1John.1-3John.1");
	});
});
