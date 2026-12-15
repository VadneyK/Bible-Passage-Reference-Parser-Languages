import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tvl.js";

describe("Localized book Gen (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tvl)", () => {
		assert.equal(p.parse("Kenese 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kene 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tvl)", () => {
		const samples = [
			"Kenese 1:1",
			"Kene 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tvl)", () => {
		assert.equal(p.parse("Esoto 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eso 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tvl)", () => {
		const samples = [
			"Esoto 1:1",
			"Eso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tvl)", () => {
		assert.equal(p.parse("Levitiko 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tvl)", () => {
		const samples = [
			"Levitiko 1:1",
			"Levi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tvl)", () => {
		assert.equal(p.parse("Numela 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nume 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tvl)", () => {
		const samples = [
			"Numela 1:1",
			"Nume 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tvl)", () => {
		assert.equal(p.parse("Tagiga A Ielemia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Tagi 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tvl)", () => {
		const samples = [
			"Tagiga A Ielemia 1:1",
			"Tagi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tvl)", () => {
		assert.equal(p.parse("Fakaasiga 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Faka 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tvl)", () => {
		const samples = [
			"Fakaasiga 1:1",
			"Faka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tvl)", () => {
		assert.equal(p.parse("Teutelonome 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Teu 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tvl)", () => {
		const samples = [
			"Teutelonome 1:1",
			"Teu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tvl)", () => {
		assert.equal(p.parse("Iosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iosu 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tvl)", () => {
		const samples = [
			"Iosua 1:1",
			"Iosu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tvl)", () => {
		assert.equal(p.parse("Famasino 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Fama 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tvl)", () => {
		const samples = [
			"Famasino 1:1",
			"Fama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tvl)", () => {
		assert.equal(p.parse("Luta 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tvl)", () => {
		const samples = [
			"Luta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tvl)", () => {
		assert.equal(p.parse("Isaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tvl)", () => {
		const samples = [
			"Isaia 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tvl)", () => {
		assert.equal(p.parse("1 Samuelu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Samu 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tvl)", () => {
		const samples = [
			"1 Samuelu 1:1",
			"1. Samuelu 1:1",
			"1Samu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tvl)", () => {
		assert.equal(p.parse("2 Samuelu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Samu 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tvl)", () => {
		const samples = [
			"2 Samuelu 1:1",
			"2. Samuelu 1:1",
			"2Samu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tvl)", () => {
		assert.equal(p.parse("1Tupu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Tupu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Tupu 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tvl)", () => {
		const samples = [
			"1Tupu 1:1",
			"1 Tupu 1:1",
			"1. Tupu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tvl)", () => {
		assert.equal(p.parse("2Tupu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Tupu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Tupu 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tvl)", () => {
		const samples = [
			"2Tupu 1:1",
			"2 Tupu 1:1",
			"2. Tupu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tvl)", () => {
		assert.equal(p.parse("1 Nofoaiga Tupu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Nofoaiga Tupu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Ntupu 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tvl)", () => {
		const samples = [
			"1 Nofoaiga Tupu 1:1",
			"1. Nofoaiga Tupu 1:1",
			"1Ntupu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tvl)", () => {
		assert.equal(p.parse("2 Nofoaiga Tupu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Nofoaiga Tupu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Ntupu 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tvl)", () => {
		const samples = [
			"2 Nofoaiga Tupu 1:1",
			"2. Nofoaiga Tupu 1:1",
			"2Ntupu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tvl)", () => {
		assert.equal(p.parse("Esela 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tvl)", () => {
		const samples = [
			"Esela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tvl)", () => {
		assert.equal(p.parse("Neemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nee 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tvl)", () => {
		const samples = [
			"Neemia 1:1",
			"Nee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tvl)", () => {
		assert.equal(p.parse("Eseta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tvl)", () => {
		const samples = [
			"Eseta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tvl)", () => {
		assert.equal(p.parse("Iopu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tvl)", () => {
		const samples = [
			"Iopu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tvl)", () => {
		assert.equal(p.parse("Salamo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sala 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tvl)", () => {
		const samples = [
			"Salamo 1:1",
			"Sala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tvl)", () => {
		assert.equal(p.parse("Faataoto 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Faata 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tvl)", () => {
		const samples = [
			"Faataoto 1:1",
			"Faata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tvl)", () => {
		assert.equal(p.parse("Failauga 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Faila 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tvl)", () => {
		const samples = [
			"Failauga 1:1",
			"Faila 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tvl)", () => {
		assert.equal(p.parse("Pese A Solomona 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Pese 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tvl)", () => {
		const samples = [
			"Pese A Solomona 1:1",
			"Pese 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tvl)", () => {
		assert.equal(p.parse("Ielemia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Iele 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tvl)", () => {
		const samples = [
			"Ielemia 1:1",
			"Iele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tvl)", () => {
		assert.equal(p.parse("Esekielu 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eseki 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tvl)", () => {
		const samples = [
			"Esekielu 1:1",
			"Eseki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tvl)", () => {
		assert.equal(p.parse("Tanielu 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Tani 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tvl)", () => {
		const samples = [
			"Tanielu 1:1",
			"Tani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tvl)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hose 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tvl)", () => {
		const samples = [
			"Hosea 1:1",
			"Hose 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tvl)", () => {
		assert.equal(p.parse("Ioelu 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tvl)", () => {
		const samples = [
			"Ioelu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tvl)", () => {
		assert.equal(p.parse("Amosa 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tvl)", () => {
		const samples = [
			"Amosa 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tvl)", () => {
		assert.equal(p.parse("Opetaia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ope 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tvl)", () => {
		const samples = [
			"Opetaia 1:1",
			"Ope 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tvl)", () => {
		assert.equal(p.parse("Iona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tvl)", () => {
		const samples = [
			"Iona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tvl)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tvl)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tvl)", () => {
		assert.equal(p.parse("Nauma 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nau 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tvl)", () => {
		const samples = [
			"Nauma 1:1",
			"Nau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tvl)", () => {
		assert.equal(p.parse("Sapakuka 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Sapa 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tvl)", () => {
		const samples = [
			"Sapakuka 1:1",
			"Sapa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tvl)", () => {
		assert.equal(p.parse("Sefanaia 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefa 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tvl)", () => {
		const samples = [
			"Sefanaia 1:1",
			"Sefa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tvl)", () => {
		assert.equal(p.parse("Hakai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haka 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tvl)", () => {
		const samples = [
			"Hakai 1:1",
			"Haka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tvl)", () => {
		assert.equal(p.parse("Sakalia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Saka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tvl)", () => {
		const samples = [
			"Sakalia 1:1",
			"Saka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tvl)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tvl)", () => {
		const samples = [
			"Malaki 1:1",
			"Mala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tvl)", () => {
		assert.equal(p.parse("Mataio 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mata 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tvl)", () => {
		const samples = [
			"Mataio 1:1",
			"Mata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tvl)", () => {
		assert.equal(p.parse("Maleko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Male 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tvl)", () => {
		const samples = [
			"Maleko 1:1",
			"Male 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tvl)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tvl)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tvl)", () => {
		assert.equal(p.parse("1Ioa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ioane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ioane 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tvl)", () => {
		const samples = [
			"1Ioa 1:1",
			"1 Ioane 1:1",
			"1. Ioane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tvl)", () => {
		assert.equal(p.parse("2Ioa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ioane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ioane 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tvl)", () => {
		const samples = [
			"2Ioa 1:1",
			"2 Ioane 1:1",
			"2. Ioane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tvl)", () => {
		assert.equal(p.parse("3 Ioane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ioa 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tvl)", () => {
		const samples = [
			"3 Ioane 1:1",
			"3Ioa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tvl)", () => {
		assert.equal(p.parse("Ioane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ioa 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tvl)", () => {
		const samples = [
			"Ioane 1:1",
			"Ioa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tvl)", () => {
		assert.equal(p.parse("Galuega 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Galu 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tvl)", () => {
		const samples = [
			"Galuega 1:1",
			"Galu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tvl)", () => {
		assert.equal(p.parse("Loma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tvl)", () => {
		const samples = [
			"Loma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tvl)", () => {
		assert.equal(p.parse("1 Kolinito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolinito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Koli 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tvl)", () => {
		const samples = [
			"1 Kolinito 1:1",
			"1. Kolinito 1:1",
			"1Koli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tvl)", () => {
		assert.equal(p.parse("2 Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Koli 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tvl)", () => {
		const samples = [
			"2 Kolinito 1:1",
			"2. Kolinito 1:1",
			"2Koli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tvl)", () => {
		assert.equal(p.parse("Kolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tvl)", () => {
		const samples = [
			"Kolose 1:1",
			"Kolo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tvl)", () => {
		assert.equal(p.parse("Kalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kala 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tvl)", () => {
		const samples = [
			"Kalatia 1:1",
			"Kala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tvl)", () => {
		assert.equal(p.parse("Efeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tvl)", () => {
		const samples = [
			"Efeso 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tvl)", () => {
		assert.equal(p.parse("Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tvl)", () => {
		const samples = [
			"Filipi 1:1",
			"Fili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tvl)", () => {
		assert.equal(p.parse("1 Tesalonia 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonia 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tesa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tvl)", () => {
		const samples = [
			"1 Tesalonia 1:1",
			"1. Tesalonia 1:1",
			"1Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tvl)", () => {
		assert.equal(p.parse("2 Tesalonia 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonia 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tesa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tvl)", () => {
		const samples = [
			"2 Tesalonia 1:1",
			"2. Tesalonia 1:1",
			"2Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tvl)", () => {
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tvl)", () => {
		const samples = [
			"1 Timoteo 1:1",
			"1. Timoteo 1:1",
			"1Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tvl)", () => {
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tvl)", () => {
		const samples = [
			"2 Timoteo 1:1",
			"2. Timoteo 1:1",
			"2Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tvl)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tvl)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tvl)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tvl)", () => {
		const samples = [
			"Filemoni 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tvl)", () => {
		assert.equal(p.parse("Epelu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Epe 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tvl)", () => {
		const samples = [
			"Epelu 1:1",
			"Epe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tvl)", () => {
		assert.equal(p.parse("Iakopo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Iako 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tvl)", () => {
		const samples = [
			"Iakopo 1:1",
			"Iako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tvl)", () => {
		assert.equal(p.parse("1 Petelu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petelu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pete 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tvl)", () => {
		const samples = [
			"1 Petelu 1:1",
			"1. Petelu 1:1",
			"1Pete 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tvl)", () => {
		assert.equal(p.parse("2 Petelu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petelu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pete 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tvl)", () => {
		const samples = [
			"2 Petelu 1:1",
			"2. Petelu 1:1",
			"2Pete 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tvl)", () => {
		assert.equal(p.parse("Iuta 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tvl)", () => {
		const samples = [
			"Iuta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tvl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tvl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ioa - 3 Ioane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ioa – 3 Ioane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ioa — 3 Ioane").osis(), "1John.1-3John.1");
	});
});
