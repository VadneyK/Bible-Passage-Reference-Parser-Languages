import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ton.js";

describe("Localized book Gen (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ton)", () => {
		assert.equal(p.parse("Ko Sēnesi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jenesi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Sēn 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ton)", () => {
		const samples = [
			"Ko Sēnesi 1:1",
			"Jenesi 1:1",
			"Sēn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ton)", () => {
		assert.equal(p.parse("Ko ‘Ekisoto 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ekesotosi 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("‘Eki 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ton)", () => {
		const samples = [
			"Ko ‘Ekisoto 1:1",
			"Ekesotosi 1:1",
			"‘Eki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ton)", () => {
		assert.equal(p.parse("Levitiko 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ton)", () => {
		const samples = [
			"Levitiko 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ton)", () => {
		assert.equal(p.parse("Nomiba 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nōmipa 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nōm 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ton)", () => {
		const samples = [
			"Nomiba 1:1",
			"Nōmipa 1:1",
			"Nōm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ton)", () => {
		assert.equal(p.parse("Koe Tagilaulau A Jelemaia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Koni Tangilāulau 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Tangi 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ton)", () => {
		const samples = [
			"Koe Tagilaulau A Jelemaia 1:1",
			"Koni Tangilāulau 1:1",
			"Tangi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ton)", () => {
		assert.equal(p.parse("Ko E Me‘a Fakahā 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Fakaha 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Fakahā 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Fkhā 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ton)", () => {
		const samples = [
			"Ko E Me‘a Fakahā 1:1",
			"Fakaha 1:1",
			"Fakahā 1:1",
			"Fkhā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ton)", () => {
		assert.equal(p.parse("Ko Teutalōnome 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Teutalonome 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Teu 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ton)", () => {
		const samples = [
			"Ko Teutalōnome 1:1",
			"Teutalonome 1:1",
			"Teu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ton)", () => {
		assert.equal(p.parse("Ko Siosiua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josiua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Sios 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ton)", () => {
		const samples = [
			"Ko Siosiua 1:1",
			"Josiua 1:1",
			"Sios 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ton)", () => {
		assert.equal(p.parse("Koe Kau Fakamau 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Kau Fakamaau 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Fkm 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ton)", () => {
		const samples = [
			"Koe Kau Fakamau 1:1",
			"Kau Fakamaau 1:1",
			"Fkm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ton)", () => {
		assert.equal(p.parse("Ko Lute 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Lute 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Luté 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ton)", () => {
		const samples = [
			"Ko Lute 1:1",
			"Lute 1:1",
			"Luté 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Isaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ko ‘Aisea 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("‘Ais 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ton)", () => {
		const samples = [
			"Koe Tohi A Isaia 1:1",
			"Ko ‘Aisea 1:1",
			"‘Ais 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ton)", () => {
		assert.equal(p.parse("1 Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sām 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sām 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ko 1 Sāmiuela 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ton)", () => {
		const samples = [
			"1 Samuela 1:1",
			"1 Sām 1:1",
			"1. Samuela 1:1",
			"1. Sām 1:1",
			"Ko 1 Sāmiuela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ton)", () => {
		assert.equal(p.parse("2 Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sām 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sām 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sām 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sām 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Ko 2 Sāmiuela 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ton)", () => {
		const samples = [
			"2 Samuela 1:1",
			"2 Sām 1:1",
			"2. Samuela 1:1",
			"2. Sām 1:1",
			"II Samuela 1:1",
			"II Sām 1:1",
			"II. Samuela 1:1",
			"II. Sām 1:1",
			"Ko 2 Sāmiuela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ton)", () => {
		assert.equal(p.parse("Ko 1 Tu‘i 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Koe Gaahi Tu‘i 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Tu‘i 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Koe Gaahi Tu‘i 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Tu‘i 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ton)", () => {
		const samples = [
			"Ko 1 Tu‘i 1:1",
			"1 Koe Gaahi Tu‘i 1:1",
			"1 Tu‘i 1:1",
			"1. Koe Gaahi Tu‘i 1:1",
			"1. Tu‘i 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ton)", () => {
		assert.equal(p.parse("Ko 2 Tu‘i 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Koe Gaahi Tu‘i 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Tu‘i 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Koe Gaahi Tu‘i 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Tu‘i 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Koe Gaahi Tu‘i 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Tu‘i 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Koe Gaahi Tu‘i 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Tu‘i 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ton)", () => {
		const samples = [
			"Ko 2 Tu‘i 1:1",
			"2 Koe Gaahi Tu‘i 1:1",
			"2 Tu‘i 1:1",
			"2. Koe Gaahi Tu‘i 1:1",
			"2. Tu‘i 1:1",
			"II Koe Gaahi Tu‘i 1:1",
			"II Tu‘i 1:1",
			"II. Koe Gaahi Tu‘i 1:1",
			"II. Tu‘i 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ton)", () => {
		assert.equal(p.parse("1 Koe Tohi Fakamatala Mea Hokohoko 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kal 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Koe Tohi Fakamatala Mea Hokohoko 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kal 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ton)", () => {
		const samples = [
			"1 Koe Tohi Fakamatala Mea Hokohoko 1:1",
			"1 Kal 1:1",
			"1. Koe Tohi Fakamatala Mea Hokohoko 1:1",
			"1. Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ton)", () => {
		assert.equal(p.parse("2 Koe Tohi Fakamatala Mea Hokohoko 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kal 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Koe Tohi Fakamatala Mea Hokohoko 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kal 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Koe Tohi Fakamatala Mea Hokohoko 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kal 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Koe Tohi Fakamatala Mea Hokohoko 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kal 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ton)", () => {
		const samples = [
			"2 Koe Tohi Fakamatala Mea Hokohoko 1:1",
			"2 Kal 1:1",
			"2. Koe Tohi Fakamatala Mea Hokohoko 1:1",
			"2. Kal 1:1",
			"II Koe Tohi Fakamatala Mea Hokohoko 1:1",
			"II Kal 1:1",
			"II. Koe Tohi Fakamatala Mea Hokohoko 1:1",
			"II. Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Esela 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ko ‘Ēsela 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("‘Ēsela 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ton)", () => {
		const samples = [
			"Koe Tohi A Esela 1:1",
			"Ko ‘Ēsela 1:1",
			"‘Ēsela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Nehemaia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Ko Nehemaia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehe 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ton)", () => {
		const samples = [
			"Koe Tohi A Nehemaia 1:1",
			"Ko Nehemaia 1:1",
			"Nehe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Eseta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ko ‘Ēseta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("‘Ēseta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ton)", () => {
		const samples = [
			"Koe Tohi A Eseta 1:1",
			"Ko ‘Ēseta 1:1",
			"‘Ēseta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Jobe 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ko Siope 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Siope 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ton)", () => {
		const samples = [
			"Koe Tohi A Jobe 1:1",
			"Ko Siope 1:1",
			"Siope 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ton)", () => {
		assert.equal(p.parse("Koe Gaahi Same 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ko E Saame 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Saame 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ton)", () => {
		const samples = [
			"Koe Gaahi Same 1:1",
			"Ko E Saame 1:1",
			"Saame 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ton)", () => {
		assert.equal(p.parse("Koe Gaahi Lea Fakatātā 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Palōvepi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pal 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ton)", () => {
		const samples = [
			"Koe Gaahi Lea Fakatātā 1:1",
			"Palōvepi 1:1",
			"Pal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ton)", () => {
		assert.equal(p.parse("Koe Tohi Ae Tagata Malaga 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Koheleti 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Koh 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ton)", () => {
		const samples = [
			"Koe Tohi Ae Tagata Malaga 1:1",
			"Koheleti 1:1",
			"Koh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ton)", () => {
		assert.equal(p.parse("Koe Hiva A Solomone 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hiva ‘O E Hiva 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hiva 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ton)", () => {
		const samples = [
			"Koe Hiva A Solomone 1:1",
			"Hiva ‘O E Hiva 1:1",
			"Hiva 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Jelemaia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ko Selemaia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Sel 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ton)", () => {
		const samples = [
			"Koe Tohi A Jelemaia 1:1",
			"Ko Selemaia 1:1",
			"Sel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Isikieli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ko ‘Isikeli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("‘Isi 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ton)", () => {
		const samples = [
			"Koe Tohi A Isikieli 1:1",
			"Ko ‘Isikeli 1:1",
			"‘Isi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Taniela 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Ko Tāniela 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Tān 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ton)", () => {
		const samples = [
			"Koe Tohi A Taniela 1:1",
			"Ko Tāniela 1:1",
			"Tān 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ko Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hōs 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ton)", () => {
		const samples = [
			"Koe Tohi A Hosea 1:1",
			"Ko Hosea 1:1",
			"Hōs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Joeli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ko Sioeli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Sioelí 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ton)", () => {
		const samples = [
			"Koe Tohi A Joeli 1:1",
			"Ko Sioeli 1:1",
			"Sioelí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ko ‘Ēmosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("‘Ēmosi 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ton)", () => {
		const samples = [
			"Koe Tohi A Amosi 1:1",
			"Ko ‘Ēmosi 1:1",
			"‘Ēmosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Obataia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ko ‘Opataia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("‘Opa 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ton)", () => {
		const samples = [
			"Koe Tohi A Obataia 1:1",
			"Ko ‘Opataia 1:1",
			"‘Opa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ko Siona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Sioná 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ton)", () => {
		const samples = [
			"Koe Tohi A Jona 1:1",
			"Ko Siona 1:1",
			"Sioná 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Maika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Ko Maika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Maiká 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ton)", () => {
		const samples = [
			"Koe Tohi A Maika 1:1",
			"Ko Maika 1:1",
			"Maiká 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Nehumi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Ko Nēhumi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nēhu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ton)", () => {
		const samples = [
			"Koe Tohi A Nehumi 1:1",
			"Ko Nēhumi 1:1",
			"Nēhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Habakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ko Hapakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hap 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ton)", () => {
		const samples = [
			"Koe Tohi A Habakuki 1:1",
			"Ko Hapakuki 1:1",
			"Hap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Sefanaia 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Ko Sefanaia 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ton)", () => {
		const samples = [
			"Koe Tohi A Sefanaia 1:1",
			"Ko Sefanaia 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Hakeai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ko Hākeai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hāk 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ton)", () => {
		const samples = [
			"Koe Tohi A Hakeai 1:1",
			"Ko Hākeai 1:1",
			"Hāk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Sakalaia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Ko Sākalaia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sāk 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ton)", () => {
		const samples = [
			"Koe Tohi A Sakalaia 1:1",
			"Ko Sākalaia 1:1",
			"Sāk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ton)", () => {
		assert.equal(p.parse("Koe Tohi A Malakai 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Ko Malakai 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ton)", () => {
		const samples = [
			"Koe Tohi A Malakai 1:1",
			"Ko Malakai 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ton)", () => {
		assert.equal(p.parse("E Matiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mātiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mātiú 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Māt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ton)", () => {
		const samples = [
			"E Matiu 1:1",
			"Mātiu 1:1",
			"Mātiú 1:1",
			"Māt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ton)", () => {
		assert.equal(p.parse("Ma‘ake 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Ma‘aké 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maake 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ton)", () => {
		const samples = [
			"Ma‘ake 1:1",
			"Ma‘aké 1:1",
			"Maake 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ton)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luké 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ton)", () => {
		const samples = [
			"Luke 1:1",
			"Luké 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ton)", () => {
		assert.equal(p.parse("1 Sione 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Sione 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Sioné 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("A Jone 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ton)", () => {
		const samples = [
			"1 Sione 1:1",
			"1. Sione 1:1",
			"Sioné 1 1:1",
			"A Jone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ton)", () => {
		assert.equal(p.parse("2 Sione 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jone 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Sione 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jone 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Sione 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jone 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Sione 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jone 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Sioné 2 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ton)", () => {
		const samples = [
			"2 Sione 1:1",
			"2 Jone 1:1",
			"2. Sione 1:1",
			"2. Jone 1:1",
			"II Sione 1:1",
			"II Jone 1:1",
			"II. Sione 1:1",
			"II. Jone 1:1",
			"Sioné 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ton)", () => {
		assert.equal(p.parse("Sione 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Sioné 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jone 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ton)", () => {
		const samples = [
			"Sione 1:1",
			"Sioné 1:1",
			"Jone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ton)", () => {
		assert.equal(p.parse("‘Apositoló 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Koe Gaue 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ngāue 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ngā 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ton)", () => {
		const samples = [
			"‘Apositoló 1:1",
			"Koe Gaue 1:1",
			"Ngāue 1:1",
			"Ngā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ton)", () => {
		assert.equal(p.parse("Loma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ton)", () => {
		const samples = [
			"Loma 1:1",
			"Lom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ton)", () => {
		assert.equal(p.parse("Kolinitō 1 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kolinito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kolinitō 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kol 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolinito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolinitō 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kol 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ton)", () => {
		const samples = [
			"Kolinitō 1 1:1",
			"1 Kolinito 1:1",
			"1 Kolinitō 1:1",
			"1 Kol 1:1",
			"1. Kolinito 1:1",
			"1. Kolinitō 1:1",
			"1. Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ton)", () => {
		assert.equal(p.parse("Kolinitō 2 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kolinitō 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kol 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolinitō 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kol 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kolinitō 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kol 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kolinito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kolinitō 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kol 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ton)", () => {
		const samples = [
			"Kolinitō 2 1:1",
			"2 Kolinito 1:1",
			"2 Kolinitō 1:1",
			"2 Kol 1:1",
			"2. Kolinito 1:1",
			"2. Kolinitō 1:1",
			"2. Kol 1:1",
			"II Kolinito 1:1",
			"II Kolinitō 1:1",
			"II Kol 1:1",
			"II. Kolinito 1:1",
			"II. Kolinitō 1:1",
			"II. Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ton)", () => {
		assert.equal(p.parse("Kolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosé 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ton)", () => {
		const samples = [
			"Kolose 1:1",
			"Kolosé 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ton)", () => {
		assert.equal(p.parse("Kakai Kaletia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kalētia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kalētiá 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ton)", () => {
		const samples = [
			"Kakai Kaletia 1:1",
			"Kalētia 1:1",
			"Kalētiá 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ton)", () => {
		assert.equal(p.parse("Kakai Efeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("‘Efesō 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ʻEfesō 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("‘Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ton)", () => {
		const samples = [
			"Kakai Efeso 1:1",
			"‘Efesō 1:1",
			"ʻEfesō 1:1",
			"‘Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ton)", () => {
		assert.equal(p.parse("Filibai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipaí 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ton)", () => {
		const samples = [
			"Filibai 1:1",
			"Filipai 1:1",
			"Filipaí 1:1",
			"Filip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ton)", () => {
		assert.equal(p.parse("1 Tesalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tesalonaiká 1 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tesalonaika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ton)", () => {
		const samples = [
			"1 Tesalonaika 1:1",
			"1 Tesalonika 1:1",
			"1 Tes 1:1",
			"1. Tesalonaika 1:1",
			"1. Tesalonika 1:1",
			"1. Tes 1:1",
			"Tesalonaiká 1 1:1",
			"1Tesalonaika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ton)", () => {
		assert.equal(p.parse("Tesalonaiká 2 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tesalonaiká 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonaiká 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonaiká 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalonaiká 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalonaiká 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ton)", () => {
		const samples = [
			"Tesalonaiká 2 1:1",
			"2Tesalonaiká 1:1",
			"2 Tesalonaiká 1:1",
			"2 Tesalonika 1:1",
			"2 Tes 1:1",
			"2. Tesalonaiká 1:1",
			"2. Tesalonika 1:1",
			"2. Tes 1:1",
			"II Tesalonaiká 1:1",
			"II Tesalonika 1:1",
			"II Tes 1:1",
			"II. Tesalonaiká 1:1",
			"II. Tesalonika 1:1",
			"II. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ton)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tīmote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tīm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tīmote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tīm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Tīmoté 1 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tīmote 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ton)", () => {
		const samples = [
			"1 Timote 1:1",
			"1 Tīmote 1:1",
			"1 Tīm 1:1",
			"1. Timote 1:1",
			"1. Tīmote 1:1",
			"1. Tīm 1:1",
			"Tīmoté 1 1:1",
			"1Tīmote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ton)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tīmote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tīm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tīmote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tīm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tīmote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tīm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tīmote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tīm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tīmoté 2 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tīmote 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ton)", () => {
		const samples = [
			"2 Timote 1:1",
			"2 Tīmote 1:1",
			"2 Tīm 1:1",
			"2. Timote 1:1",
			"2. Tīmote 1:1",
			"2. Tīm 1:1",
			"II Timote 1:1",
			"II Tīmote 1:1",
			"II Tīm 1:1",
			"II. Timote 1:1",
			"II. Tīmote 1:1",
			"II. Tīm 1:1",
			"Tīmoté 2 1:1",
			"2Tīmote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ton)", () => {
		assert.equal(p.parse("Taitusi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Taitusí 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tait 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ton)", () => {
		const samples = [
			"Taitusi 1:1",
			"Taitusí 1:1",
			"Tait 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ton)", () => {
		assert.equal(p.parse("Filimone 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimoné 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ton)", () => {
		const samples = [
			"Filimone 1:1",
			"Filimoné 1:1",
			"Filim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ton)", () => {
		assert.equal(p.parse("Hebelu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hepelū 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hep 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ton)", () => {
		const samples = [
			"Hebelu 1:1",
			"Hepelū 1:1",
			"Hep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ton)", () => {
		assert.equal(p.parse("Jemesi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Sēmisi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Sēmisí 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Sēm 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ton)", () => {
		const samples = [
			"Jemesi 1:1",
			"Sēmisi 1:1",
			"Sēmisí 1:1",
			"Sēm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ton)", () => {
		assert.equal(p.parse("Pitá 1 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Bita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Bita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ton)", () => {
		const samples = [
			"Pitá 1 1:1",
			"1 Bita 1:1",
			"1 Pita 1:1",
			"1 Pit 1:1",
			"1. Bita 1:1",
			"1. Pita 1:1",
			"1. Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ton)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("A Bita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pitá 2 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ton)", () => {
		const samples = [
			"2 Pita 1:1",
			"2 Pit 1:1",
			"2. Pita 1:1",
			"2. Pit 1:1",
			"II Pita 1:1",
			"II Pit 1:1",
			"II. Pita 1:1",
			"II. Pit 1:1",
			"A Bita 1:1",
			"Pitá 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ton)", () => {
		assert.equal(p.parse("Siuta 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jute 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ton)", () => {
		const samples = [
			"Siuta 1:1",
			"Jute 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ton)", () => {
		assert.equal(p.parse("3 Sione 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jone 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Sioné 3 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ton)", () => {
		const samples = [
			"3 Sione 1:1",
			"3 Jone 1:1",
			"Sioné 3 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle translations (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ton)", () => {
		assert.deepEqual(p.parse("Lev 1 (TCNT)").osis_and_translations(), [["Lev.1","TCNT"]]);
		assert.deepEqual(p.parse("Lev 1 (TMB)").osis_and_translations(), [["Lev.1","TMB"]]);
		assert.deepEqual(p.parse("Lev 1 (TWB)").osis_and_translations(), [["Lev.1","TWB"]]);
	});
});
describe("Parser helper should handle book ranges (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ton)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Sione - 3 Sione").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Sione – 3 Sione").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Sione — 3 Sione").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (ton)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle custom tests", () => {
		assert.equal(p.parse("2 Sione 2").osis(), "2John.1.2");
		assert.equal(p.parse("3 Sione 2").osis(), "3John.1.2");
	});
});
