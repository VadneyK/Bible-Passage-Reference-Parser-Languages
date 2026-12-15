import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lug.js";

describe("Localized book Gen (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lug)", () => {
		assert.equal(p.parse("Olubereberye 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Entandikwa 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Amas 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Lub 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Nta 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lug)", () => {
		const samples = [
			"Olubereberye 1:1",
			"Entandikwa 1:1",
			"Amas 1:1",
			"Lub 1:1",
			"Nta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lug)", () => {
		assert.equal(p.parse("Okuva E Misiri 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Okuva 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Okuv 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kuv 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lug)", () => {
		const samples = [
			"Okuva E Misiri 1:1",
			"Okuva 1:1",
			"Okuv 1:1",
			"Kuv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (lug)", () => {
		assert.equal(p.parse("Beeli N'ogusota 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (lug)", () => {
		const samples = [
			"Beeli N'ogusota 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (lug)", () => {
		assert.equal(p.parse("Eby'Abaleevi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Eky'abaleevi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ebyabaleevi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Abal 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (lug)", () => {
		const samples = [
			"Eby'Abaleevi 1:1",
			"Eky'abaleevi 1:1",
			"Ebyabaleevi 1:1",
			"Abal 1:1",
			"Leev 1:1",
			"Lv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (lug)", () => {
		assert.equal(p.parse("Okubala 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kubal 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Emiw 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kbl 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (lug)", () => {
		const samples = [
			"Okubala 1:1",
			"Kubal 1:1",
			"Emiw 1:1",
			"Kbl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (lug)", () => {
		assert.equal(p.parse("Siraki 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (lug)", () => {
		const samples = [
			"Siraki 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (lug)", () => {
		assert.equal(p.parse("Amagezi Ga Solomooni 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Amag 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Mag 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (lug)", () => {
		const samples = [
			"Amagezi Ga Solomooni 1:1",
			"Amag 1:1",
			"Mag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (lug)", () => {
		assert.equal(p.parse("Okukungubaga 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kung 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Okuk 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kgb 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (lug)", () => {
		const samples = [
			"Okukungubaga 1:1",
			"Kung 1:1",
			"Okuk 1:1",
			"Kgb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (lug)", () => {
		assert.equal(p.parse("Ebbaluwa Ya Yeremiya 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Bal Yer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (lug)", () => {
		const samples = [
			"Ebbaluwa Ya Yeremiya 1:1",
			"Bal Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lug)", () => {
		assert.equal(p.parse("Okubikkulirwa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Okub 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kub 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lug)", () => {
		const samples = [
			"Okubikkulirwa 1:1",
			"Okub 1:1",
			"Kub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (lug)", () => {
		assert.equal(p.parse("Manasse 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Man 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (lug)", () => {
		const samples = [
			"Manasse 1:1",
			"Man 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lug)", () => {
		assert.equal(p.parse("Ekyamateeka Olwokubiri 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Amateeka Agookubiri 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Et 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ma 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lug)", () => {
		const samples = [
			"Ekyamateeka Olwokubiri 1:1",
			"Amateeka Agookubiri 1:1",
			"Et 1:1",
			"Ma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (lug)", () => {
		assert.equal(p.parse("Yoswa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (lug)", () => {
		const samples = [
			"Yoswa 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (lug)", () => {
		assert.equal(p.parse("Ekyabalamuzi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Abalamuzi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Abalam 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Balam 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Bal 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (lug)", () => {
		const samples = [
			"Ekyabalamuzi 1:1",
			"Abalamuzi 1:1",
			"Abalam 1:1",
			"Balam 1:1",
			"Bal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lug)", () => {
		assert.equal(p.parse("Luusi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruusi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Luus 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruus 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Lus 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lug)", () => {
		const samples = [
			"Luusi 1:1",
			"Ruusi 1:1",
			"Luus 1:1",
			"Ruus 1:1",
			"Lus 1:1",
			"Ru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (lug)", () => {
		assert.equal(p.parse("1 Esideraasi 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esideraasi 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (lug)", () => {
		const samples = [
			"1 Esideraasi 1:1",
			"1 Esd 1:1",
			"1. Esideraasi 1:1",
			"1. Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (lug)", () => {
		assert.equal(p.parse("2 Esideraasi 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esideraasi 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (lug)", () => {
		const samples = [
			"2 Esideraasi 1:1",
			"2 Esd 1:1",
			"2. Esideraasi 1:1",
			"2. Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (lug)", () => {
		assert.equal(p.parse("Yisaaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yis 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (lug)", () => {
		const samples = [
			"Yisaaya 1:1",
			"Isaaya 1:1",
			"Yis 1:1",
			"Is 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (lug)", () => {
		assert.equal(p.parse("1 Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samwiri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samwiri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (lug)", () => {
		const samples = [
			"1 Samweli 1:1",
			"1 Samwiri 1:1",
			"1 Sam 1:1",
			"1. Samweli 1:1",
			"1. Samwiri 1:1",
			"1. Sam 1:1",
			"1Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (lug)", () => {
		assert.equal(p.parse("2 Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samwiri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samwiri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (lug)", () => {
		const samples = [
			"2 Samweli 1:1",
			"2 Samwiri 1:1",
			"2 Sam 1:1",
			"2. Samweli 1:1",
			"2. Samwiri 1:1",
			"2. Sam 1:1",
			"2Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (lug)", () => {
		assert.equal(p.parse("1 Bassekabaka 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Bassek 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Bak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Bassekabaka 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Bassek 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Bak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Bk 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (lug)", () => {
		const samples = [
			"1 Bassekabaka 1:1",
			"1 Bassek 1:1",
			"1 Bak 1:1",
			"1. Bassekabaka 1:1",
			"1. Bassek 1:1",
			"1. Bak 1:1",
			"1Bk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (lug)", () => {
		assert.equal(p.parse("2 Bassekabaka 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Bassek 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Bak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Bassekabaka 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Bassek 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Bak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Bk 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (lug)", () => {
		const samples = [
			"2 Bassekabaka 1:1",
			"2 Bassek 1:1",
			"2 Bak 1:1",
			"2. Bassekabaka 1:1",
			"2. Bassek 1:1",
			"2. Bak 1:1",
			"2Bk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (lug)", () => {
		assert.equal(p.parse("1 Ekyebyomumirembe 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ebyomumirembe 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ebyaf 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Byom 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ekyebyomumirembe 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ebyomumirembe 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ebyaf 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Byom 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1By 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (lug)", () => {
		const samples = [
			"1 Ekyebyomumirembe 1:1",
			"1 Ebyomumirembe 1:1",
			"1 Ebyaf 1:1",
			"1 Byom 1:1",
			"1. Ekyebyomumirembe 1:1",
			"1. Ebyomumirembe 1:1",
			"1. Ebyaf 1:1",
			"1. Byom 1:1",
			"1By 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (lug)", () => {
		assert.equal(p.parse("2 Ekyebyomumirembe 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ebyomumirembe 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ebyaf 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Byom 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ekyebyomumirembe 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ebyomumirembe 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ebyaf 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Byom 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2By 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (lug)", () => {
		const samples = [
			"2 Ekyebyomumirembe 1:1",
			"2 Ebyomumirembe 1:1",
			"2 Ebyaf 1:1",
			"2 Byom 1:1",
			"2. Ekyebyomumirembe 1:1",
			"2. Ebyomumirembe 1:1",
			"2. Ebyaf 1:1",
			"2. Byom 1:1",
			"2By 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (lug)", () => {
		assert.equal(p.parse("Ezera 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezer 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezir 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (lug)", () => {
		const samples = [
			"Ezera 1:1",
			"Ezer 1:1",
			"Ezir 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (lug)", () => {
		assert.equal(p.parse("Nekkemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nek 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (lug)", () => {
		const samples = [
			"Nekkemiya 1:1",
			"Nehemiya 1:1",
			"Neh 1:1",
			"Nek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (lug)", () => {
		assert.equal(p.parse("Yobu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yob 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (lug)", () => {
		const samples = [
			"Yobu 1:1",
			"Yob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (lug)", () => {
		assert.equal(p.parse("Zabbuli 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zab 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (lug)", () => {
		const samples = [
			"Zabbuli 1:1",
			"Zab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (lug)", () => {
		assert.equal(p.parse("Engero 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Eng 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Nge 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (lug)", () => {
		const samples = [
			"Engero 1:1",
			"Eng 1:1",
			"Nge 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (lug)", () => {
		assert.equal(p.parse("Omubuulizi 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kow 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mub 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (lug)", () => {
		const samples = [
			"Omubuulizi 1:1",
			"Kow 1:1",
			"Mub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (lug)", () => {
		assert.equal(p.parse("Oluyimba Lw'abavubuka Abasatu 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Kus 3 Bav 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (lug)", () => {
		const samples = [
			"Oluyimba Lw'abavubuka Abasatu 1:1",
			"Kus 3 Bav 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (lug)", () => {
		assert.equal(p.parse("Oluyimba Ssennyimba 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Oluyimba 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Oluy 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (lug)", () => {
		const samples = [
			"Oluyimba Ssennyimba 1:1",
			"Oluyimba 1:1",
			"Oluy 1:1",
			"Lu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (lug)", () => {
		assert.equal(p.parse("Yeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (lug)", () => {
		const samples = [
			"Yeremiya 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (lug)", () => {
		assert.equal(p.parse("Ezeekyeli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezeekyeri 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (lug)", () => {
		const samples = [
			"Ezeekyeli 1:1",
			"Ezeekyeri 1:1",
			"Ezek 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (lug)", () => {
		assert.equal(p.parse("Daniyeli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danyeri 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (lug)", () => {
		const samples = [
			"Daniyeli 1:1",
			"Danyeri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (lug)", () => {
		assert.equal(p.parse("Hoseya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Koseya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Kos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oz 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (lug)", () => {
		const samples = [
			"Hoseya 1:1",
			"Koseya 1:1",
			"Hos 1:1",
			"Kos 1:1",
			"Oz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (lug)", () => {
		assert.equal(p.parse("Yoweeli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoweeri 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yowel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yol 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yo 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (lug)", () => {
		const samples = [
			"Yoweeli 1:1",
			"Yoweeri 1:1",
			"Yowel 1:1",
			"Yol 1:1",
			"Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (lug)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (lug)", () => {
		const samples = [
			"Amosi 1:1",
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (lug)", () => {
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (lug)", () => {
		const samples = [
			"Obadiya 1:1",
			"Obad 1:1",
			"Ob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (lug)", () => {
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (lug)", () => {
		const samples = [
			"Yona 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (lug)", () => {
		assert.equal(p.parse("Mikka 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (lug)", () => {
		const samples = [
			"Mikka 1:1",
			"MiK 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (lug)", () => {
		assert.equal(p.parse("Nakkumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nak 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (lug)", () => {
		const samples = [
			"Nakkumu 1:1",
			"Nahumu 1:1",
			"Nah 1:1",
			"Nak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (lug)", () => {
		assert.equal(p.parse("Kaabakuuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abak 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Kaab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Kbk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (lug)", () => {
		const samples = [
			"Kaabakuuku 1:1",
			"Habakuuku 1:1",
			"Abak 1:1",
			"Kaab 1:1",
			"Hab 1:1",
			"Kbk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (lug)", () => {
		assert.equal(p.parse("Zeffaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (lug)", () => {
		const samples = [
			"Zeffaniya 1:1",
			"Zefaniya 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (lug)", () => {
		assert.equal(p.parse("Haggayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Kaggayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Kag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (lug)", () => {
		const samples = [
			"Haggayi 1:1",
			"Kaggayi 1:1",
			"Hag 1:1",
			"Kag 1:1",
			"Ag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (lug)", () => {
		assert.equal(p.parse("Zekkaliya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zekariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (lug)", () => {
		const samples = [
			"Zekkaliya 1:1",
			"Zekariya 1:1",
			"Zak 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (lug)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (lug)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lug)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lug)", () => {
		const samples = [
			"Matayo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lug)", () => {
		assert.equal(p.parse("Mariko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Makko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lug)", () => {
		const samples = [
			"Mariko 1:1",
			"Makko 1:1",
			"Mak 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lug)", () => {
		assert.equal(p.parse("Lukka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lug)", () => {
		const samples = [
			"Lukka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lug)", () => {
		assert.equal(p.parse("1Yk 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yokaana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yowanne 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yok 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yow 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yokaana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yowanne 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yok 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yow 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lug)", () => {
		const samples = [
			"1Yk 1:1",
			"1 Yokaana 1:1",
			"1 Yowanne 1:1",
			"1 Yok 1:1",
			"1 Yow 1:1",
			"1. Yokaana 1:1",
			"1. Yowanne 1:1",
			"1. Yok 1:1",
			"1. Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lug)", () => {
		assert.equal(p.parse("2Yk 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yokaana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yowanne 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yok 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yow 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yokaana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yowanne 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yok 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yow 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lug)", () => {
		const samples = [
			"2Yk 1:1",
			"2 Yokaana 1:1",
			"2 Yowanne 1:1",
			"2 Yok 1:1",
			"2 Yow 1:1",
			"2. Yokaana 1:1",
			"2. Yowanne 1:1",
			"2. Yok 1:1",
			"2. Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lug)", () => {
		assert.equal(p.parse("3 Yokaana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yowanne 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yok 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yow 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yk 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lug)", () => {
		const samples = [
			"3 Yokaana 1:1",
			"3 Yowanne 1:1",
			"3 Yok 1:1",
			"3 Yow 1:1",
			"3Yk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lug)", () => {
		assert.equal(p.parse("Yokaana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yowanne 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yok 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yow 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yk 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lug)", () => {
		const samples = [
			"Yokaana 1:1",
			"Yowanne 1:1",
			"Yok 1:1",
			"Yow 1:1",
			"Yk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lug)", () => {
		assert.equal(p.parse("Ebikolwa By'Abatume 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ebikolwa byʼAbatume 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ebikolwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ebik 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Bik 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lug)", () => {
		const samples = [
			"Ebikolwa By'Abatume 1:1",
			"Ebikolwa byʼAbatume 1:1",
			"Ebikolwa 1:1",
			"Ebik 1:1",
			"Bik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lug)", () => {
		assert.equal(p.parse("Abarooma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Abaruumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lug)", () => {
		const samples = [
			"Abarooma 1:1",
			"Abaruumi 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lug)", () => {
		assert.equal(p.parse("1 Abakkolinso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Abakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kol 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abakkolinso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kol 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lug)", () => {
		const samples = [
			"1 Abakkolinso 1:1",
			"1 Abakorinto 1:1",
			"1 Kol 1:1",
			"1 Kor 1:1",
			"1. Abakkolinso 1:1",
			"1. Abakorinto 1:1",
			"1. Kol 1:1",
			"1. Kor 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lug)", () => {
		assert.equal(p.parse("2 Abakkolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Abakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kol 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abakkolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kol 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lug)", () => {
		const samples = [
			"2 Abakkolinso 1:1",
			"2 Abakorinto 1:1",
			"2 Kol 1:1",
			"2 Kor 1:1",
			"2. Abakkolinso 1:1",
			"2. Abakorinto 1:1",
			"2. Kol 1:1",
			"2. Kor 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lug)", () => {
		assert.equal(p.parse("Abakkolosaayi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Abakolosaayi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Bak 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lug)", () => {
		const samples = [
			"Abakkolosaayi 1:1",
			"Abakolosaayi 1:1",
			"Bak 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lug)", () => {
		assert.equal(p.parse("Abaggalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Abagalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Bag 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lug)", () => {
		const samples = [
			"Abaggalatiya 1:1",
			"Abagalatiya 1:1",
			"Bag 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lug)", () => {
		assert.equal(p.parse("Abaefeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Abeefeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Beef 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Bef 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lug)", () => {
		const samples = [
			"Abaefeso 1:1",
			"Abeefeso 1:1",
			"Beef 1:1",
			"Bef 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lug)", () => {
		assert.equal(p.parse("Abafilippi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Abafiripi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Baf 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lug)", () => {
		const samples = [
			"Abafilippi 1:1",
			"Abafiripi 1:1",
			"Baf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lug)", () => {
		assert.equal(p.parse("1 Abasessaloniika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Abatessalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Basessaloniika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Bas 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Bat 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abasessaloniika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abatessalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Basessaloniika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Bas 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Bat 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Bs 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lug)", () => {
		const samples = [
			"1 Abasessaloniika 1:1",
			"1 Abatessalonika 1:1",
			"1 Basessaloniika 1:1",
			"1 Bas 1:1",
			"1 Bat 1:1",
			"1 Tes 1:1",
			"1. Abasessaloniika 1:1",
			"1. Abatessalonika 1:1",
			"1. Basessaloniika 1:1",
			"1. Bas 1:1",
			"1. Bat 1:1",
			"1. Tes 1:1",
			"1Bs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lug)", () => {
		assert.equal(p.parse("2 Abasessaloniika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Abatessalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Basessaloniika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Bas 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Bat 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abasessaloniika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abatessalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Basessaloniika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Bas 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Bat 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Bs 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lug)", () => {
		const samples = [
			"2 Abasessaloniika 1:1",
			"2 Abatessalonika 1:1",
			"2 Basessaloniika 1:1",
			"2 Bas 1:1",
			"2 Bat 1:1",
			"2 Tes 1:1",
			"2. Abasessaloniika 1:1",
			"2. Abatessalonika 1:1",
			"2. Basessaloniika 1:1",
			"2. Bas 1:1",
			"2. Bat 1:1",
			"2. Tes 1:1",
			"2Bs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lug)", () => {
		assert.equal(p.parse("1 Timoseewo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteewo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoseewo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteewo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lug)", () => {
		const samples = [
			"1 Timoseewo 1:1",
			"1 Timoteewo 1:1",
			"1 Tim 1:1",
			"1. Timoseewo 1:1",
			"1. Timoteewo 1:1",
			"1. Tim 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lug)", () => {
		assert.equal(p.parse("2 Timoseewo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteewo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoseewo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteewo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lug)", () => {
		const samples = [
			"2 Timoseewo 1:1",
			"2 Timoteewo 1:1",
			"2 Tim 1:1",
			"2. Timoseewo 1:1",
			"2. Timoteewo 1:1",
			"2. Tim 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lug)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lug)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lug)", () => {
		assert.equal(p.parse("Filemooni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Firemooni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fir 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lug)", () => {
		const samples = [
			"Filemooni 1:1",
			"Firemooni 1:1",
			"Filem 1:1",
			"Fir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lug)", () => {
		assert.equal(p.parse("Abaebbulaniya 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Abeebureeyi 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Abeeb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Beb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lug)", () => {
		const samples = [
			"Abaebbulaniya 1:1",
			"Abeebureeyi 1:1",
			"Abeeb 1:1",
			"Beb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lug)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lug)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lug)", () => {
		assert.equal(p.parse("1 Peetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lug)", () => {
		const samples = [
			"1 Peetero 1:1",
			"1 Peet 1:1",
			"1 Pet 1:1",
			"1. Peetero 1:1",
			"1. Peet 1:1",
			"1. Pet 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lug)", () => {
		assert.equal(p.parse("2 Peetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lug)", () => {
		const samples = [
			"2 Peetero 1:1",
			"2 Peet 1:1",
			"2 Pet 1:1",
			"2. Peetero 1:1",
			"2. Peet 1:1",
			"2. Pet 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lug)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lug)", () => {
		const samples = [
			"Yuda 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (lug)", () => {
		assert.equal(p.parse("Tobiiti 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (lug)", () => {
		const samples = [
			"Tobiiti 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (lug)", () => {
		assert.equal(p.parse("Yudita 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Yudit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Ydt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (lug)", () => {
		const samples = [
			"Yudita 1:1",
			"Yudit 1:1",
			"Ydt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (lug)", () => {
		assert.equal(p.parse("Baruku 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (lug)", () => {
		const samples = [
			"Baruku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (lug)", () => {
		assert.equal(p.parse("Susanna 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (lug)", () => {
		const samples = [
			"Susanna 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (lug)", () => {
		assert.equal(p.parse("1 Abamakkabeewo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Bamak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Abamakkabeewo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Bamak 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (lug)", () => {
		const samples = [
			"1 Abamakkabeewo 1:1",
			"1 Bamak 1:1",
			"1. Abamakkabeewo 1:1",
			"1. Bamak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (lug)", () => {
		assert.equal(p.parse("2 Abamakkabeewo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Bamak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Abamakkabeewo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Bamak 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (lug)", () => {
		const samples = [
			"2 Abamakkabeewo 1:1",
			"2 Bamak 1:1",
			"2. Abamakkabeewo 1:1",
			"2. Bamak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (lug)", () => {
		assert.equal(p.parse("Esiteeri Eky'oluyonaani 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Es Ol 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esit 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (lug)", () => {
		const samples = [
			"Esiteeri Eky'oluyonaani 1:1",
			"Es Ol 1:1",
			"Esit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (lug)", () => {
		assert.equal(p.parse("Esiteeri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Eseza 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Es 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (lug)", () => {
		const samples = [
			"Esiteeri 1:1",
			"Eseza 1:1",
			"Es 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (lug)", () => {
		assert.equal(p.parse("Okusaba kwa Azariya 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (lug)", () => {
		const samples = [
			"Okusaba kwa Azariya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom,Bar (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom,Bar (lug)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom,Bar (lug)", () => {
		const samples = [
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil,Phlm (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil,Phlm (lug)", () => {
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil,Phlm (lug)", () => {
		const samples = [
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lug)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yk - 3 Yokaana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yk – 3 Yokaana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yk — 3 Yokaana").osis(), "1John.1-3John.1");
	});
});
