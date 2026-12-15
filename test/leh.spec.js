import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/leh.js";

describe("Localized book Gen (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (leh)", () => {
		assert.equal(p.parse("Matalikilo 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mata 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (leh)", () => {
		const samples = [
			"Matalikilo 1:1",
			"Mata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (leh)", () => {
		assert.equal(p.parse("Kulonga 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kulo 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (leh)", () => {
		const samples = [
			"Kulonga 1:1",
			"Kulo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (leh)", () => {
		assert.equal(p.parse("Belo ansoka inene 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Belo 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (leh)", () => {
		const samples = [
			"Belo ansoka inene 1:1",
			"Belo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (leh)", () => {
		assert.equal(p.parse("Bene Lefi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (leh)", () => {
		const samples = [
			"Bene Lefi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (leh)", () => {
		assert.equal(p.parse("Shakubelenga 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Shakube 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (leh)", () => {
		const samples = [
			"Shakubelenga 1:1",
			"Shakube 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (leh)", () => {
		assert.equal(p.parse("Silaki 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sila 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (leh)", () => {
		const samples = [
			"Silaki 1:1",
			"Sila 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (leh)", () => {
		assert.equal(p.parse("Busongo Bwakwe Solomoni 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Buso 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (leh)", () => {
		const samples = [
			"Busongo Bwakwe Solomoni 1:1",
			"Buso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (leh)", () => {
		assert.equal(p.parse("Malilo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mali 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (leh)", () => {
		const samples = [
			"Malilo 1:1",
			"Mali 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (leh)", () => {
		assert.equal(p.parse("Jelemiya2 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Jele2 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (leh)", () => {
		const samples = [
			"Jelemiya2 1:1",
			"Jele2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (leh)", () => {
		assert.equal(p.parse("Ciyubululo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ciyu 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (leh)", () => {
		const samples = [
			"Ciyubululo 1:1",
			"Ciyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (leh)", () => {
		assert.equal(p.parse("Dutolonomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Duto 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (leh)", () => {
		const samples = [
			"Dutolonomi 1:1",
			"Duto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (leh)", () => {
		assert.equal(p.parse("Joshuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joshu 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (leh)", () => {
		const samples = [
			"Joshuwa 1:1",
			"Joshu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (leh)", () => {
		assert.equal(p.parse("Boomboloshi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Boombo 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (leh)", () => {
		const samples = [
			"Boomboloshi 1:1",
			"Boombo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (leh)", () => {
		assert.equal(p.parse("Lute 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (leh)", () => {
		const samples = [
			"Lute 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (leh)", () => {
		assert.equal(p.parse("Isaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (leh)", () => {
		const samples = [
			"Isaya 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (leh)", () => {
		assert.equal(p.parse("1 Samwelo 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samwe 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samwelo 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samwe 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (leh)", () => {
		const samples = [
			"1 Samwelo 1:1",
			"1 Samwe 1:1",
			"1. Samwelo 1:1",
			"1. Samwe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (leh)", () => {
		assert.equal(p.parse("2 Samwelo 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samwe 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samwelo 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samwe 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (leh)", () => {
		const samples = [
			"2 Samwelo 1:1",
			"2 Samwe 1:1",
			"2. Samwelo 1:1",
			"2. Samwe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (leh)", () => {
		assert.equal(p.parse("1 Baami 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Baami 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (leh)", () => {
		const samples = [
			"1 Baami 1:1",
			"1. Baami 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (leh)", () => {
		assert.equal(p.parse("2 Baami 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Baami 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (leh)", () => {
		const samples = [
			"2 Baami 1:1",
			"2. Baami 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (leh)", () => {
		assert.equal(p.parse("1 Makani 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Maka 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Makani 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Maka 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (leh)", () => {
		const samples = [
			"1 Makani 1:1",
			"1 Maka 1:1",
			"1. Makani 1:1",
			"1. Maka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (leh)", () => {
		assert.equal(p.parse("2 Makani 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Maka 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Makani 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Maka 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (leh)", () => {
		const samples = [
			"2 Makani 1:1",
			"2 Maka 1:1",
			"2. Makani 1:1",
			"2. Maka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (leh)", () => {
		assert.equal(p.parse("Esila 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (leh)", () => {
		const samples = [
			"Esila 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (leh)", () => {
		assert.equal(p.parse("Neyemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neye 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (leh)", () => {
		const samples = [
			"Neyemiya 1:1",
			"Neye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (leh)", () => {
		assert.equal(p.parse("Esita 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (leh)", () => {
		const samples = [
			"Esita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (leh)", () => {
		assert.equal(p.parse("Jobo 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (leh)", () => {
		const samples = [
			"Jobo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (leh)", () => {
		assert.equal(p.parse("Kulumbaisha 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Kulu 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (leh)", () => {
		const samples = [
			"Kulumbaisha 1:1",
			"Kulu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (leh)", () => {
		assert.equal(p.parse("Tushimpi 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (leh)", () => {
		const samples = [
			"Tushimpi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (leh)", () => {
		assert.equal(p.parse("Shikushimikila 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Shikushi 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (leh)", () => {
		const samples = [
			"Shikushimikila 1:1",
			"Shikushi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (leh)", () => {
		assert.equal(p.parse("Lwiimbo lwakwe Solomoni 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Lwiimbo 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (leh)", () => {
		const samples = [
			"Lwiimbo lwakwe Solomoni 1:1",
			"Lwiimbo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (leh)", () => {
		assert.equal(p.parse("Jelemiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jele 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (leh)", () => {
		const samples = [
			"Jelemiya 1:1",
			"Jele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (leh)", () => {
		assert.equal(p.parse("Esekelo 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ese 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (leh)", () => {
		const samples = [
			"Esekelo 1:1",
			"Ese 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (leh)", () => {
		assert.equal(p.parse("Danyelo 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danye 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (leh)", () => {
		const samples = [
			"Danyelo 1:1",
			"Danye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (leh)", () => {
		assert.equal(p.parse("Osiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Osi 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (leh)", () => {
		const samples = [
			"Osiya 1:1",
			"Osi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (leh)", () => {
		assert.equal(p.parse("Jowelo 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jowe 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (leh)", () => {
		const samples = [
			"Jowelo 1:1",
			"Jowe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (leh)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (leh)", () => {
		const samples = [
			"Amosi 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (leh)", () => {
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadi 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (leh)", () => {
		const samples = [
			"Obadiya 1:1",
			"Obadi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (leh)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (leh)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (leh)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (leh)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (leh)", () => {
		assert.equal(p.parse("Naamu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (leh)", () => {
		const samples = [
			"Naamu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (leh)", () => {
		assert.equal(p.parse("Abakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abaku 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (leh)", () => {
		const samples = [
			"Abakuku 1:1",
			"Abaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (leh)", () => {
		assert.equal(p.parse("Sefaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefa 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (leh)", () => {
		const samples = [
			"Sefaniya 1:1",
			"Sefa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (leh)", () => {
		assert.equal(p.parse("Agayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aga 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (leh)", () => {
		const samples = [
			"Agayi 1:1",
			"Aga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (leh)", () => {
		assert.equal(p.parse("Sekaliya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Seka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (leh)", () => {
		const samples = [
			"Sekaliya 1:1",
			"Seka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (leh)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (leh)", () => {
		const samples = [
			"Malaki 1:1",
			"Mala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (leh)", () => {
		assert.equal(p.parse("Mateyo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mate 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (leh)", () => {
		const samples = [
			"Mateyo 1:1",
			"Mate 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (leh)", () => {
		assert.equal(p.parse("Maako 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (leh)", () => {
		const samples = [
			"Maako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (leh)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (leh)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (leh)", () => {
		assert.equal(p.parse("1 Joni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joni 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (leh)", () => {
		const samples = [
			"1 Joni 1:1",
			"1. Joni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (leh)", () => {
		assert.equal(p.parse("2 Joni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joni 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (leh)", () => {
		const samples = [
			"2 Joni 1:1",
			"2. Joni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (leh)", () => {
		assert.equal(p.parse("3 Joni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joni 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (leh)", () => {
		const samples = [
			"3 Joni 1:1",
			"3. Joni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (leh)", () => {
		assert.equal(p.parse("Joni 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (leh)", () => {
		const samples = [
			"Joni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (leh)", () => {
		assert.equal(p.parse("Milimo ya Batumwi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mili 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (leh)", () => {
		const samples = [
			"Milimo ya Batumwi 1:1",
			"Mili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (leh)", () => {
		assert.equal(p.parse("Bene Loma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Loma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (leh)", () => {
		const samples = [
			"Bene Loma 1:1",
			"Loma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (leh)", () => {
		assert.equal(p.parse("1 Bene Kolinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Koli 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bene Kolinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koli 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (leh)", () => {
		const samples = [
			"1 Bene Kolinto 1:1",
			"1 Koli 1:1",
			"1. Bene Kolinto 1:1",
			"1. Koli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (leh)", () => {
		assert.equal(p.parse("2 Bene Kolinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Koli 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bene Kolinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koli 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (leh)", () => {
		const samples = [
			"2 Bene Kolinto 1:1",
			"2 Koli 1:1",
			"2. Bene Kolinto 1:1",
			"2. Koli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (leh)", () => {
		assert.equal(p.parse("Bene Kolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (leh)", () => {
		const samples = [
			"Bene Kolose 1:1",
			"Kolo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (leh)", () => {
		assert.equal(p.parse("Bene Galatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gala 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (leh)", () => {
		const samples = [
			"Bene Galatiya 1:1",
			"Gala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (leh)", () => {
		assert.equal(p.parse("Bene Efeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (leh)", () => {
		const samples = [
			"Bene Efeso 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (leh)", () => {
		assert.equal(p.parse("Bene Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (leh)", () => {
		const samples = [
			"Bene Filipi 1:1",
			"Fili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (leh)", () => {
		assert.equal(p.parse("1 Bene Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Bene Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (leh)", () => {
		const samples = [
			"1 Bene Tesalonika 1:1",
			"1 Tesa 1:1",
			"1. Bene Tesalonika 1:1",
			"1. Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (leh)", () => {
		assert.equal(p.parse("2 Bene Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Bene Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (leh)", () => {
		const samples = [
			"2 Bene Tesalonika 1:1",
			"2 Tesa 1:1",
			"2. Bene Tesalonika 1:1",
			"2. Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (leh)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (leh)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 Timo 1:1",
			"1. Timoti 1:1",
			"1. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (leh)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (leh)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 Timo 1:1",
			"2. Timoti 1:1",
			"2. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (leh)", () => {
		assert.equal(p.parse("Taitasi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Taita 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (leh)", () => {
		const samples = [
			"Taitasi 1:1",
			"Taita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (leh)", () => {
		assert.equal(p.parse("Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimo 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (leh)", () => {
		const samples = [
			"Filimoni 1:1",
			"Filimo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (leh)", () => {
		assert.equal(p.parse("Bene Ebulu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebulu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (leh)", () => {
		const samples = [
			"Bene Ebulu 1:1",
			"Ebulu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (leh)", () => {
		assert.equal(p.parse("Jemusi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jemu 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (leh)", () => {
		const samples = [
			"Jemusi 1:1",
			"Jemu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (leh)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (leh)", () => {
		const samples = [
			"1 Pita 1:1",
			"1. Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (leh)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (leh)", () => {
		const samples = [
			"2 Pita 1:1",
			"2. Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (leh)", () => {
		assert.equal(p.parse("Judi 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (leh)", () => {
		const samples = [
			"Judi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (leh)", () => {
		assert.equal(p.parse("Tobiti 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (leh)", () => {
		const samples = [
			"Tobiti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (leh)", () => {
		assert.equal(p.parse("Judisi 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (leh)", () => {
		const samples = [
			"Judisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (leh)", () => {
		assert.equal(p.parse("Baluku 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Balu 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (leh)", () => {
		const samples = [
			"Baluku 1:1",
			"Balu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (leh)", () => {
		assert.equal(p.parse("Susana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susa 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (leh)", () => {
		const samples = [
			"Susana 1:1",
			"Susa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (leh)", () => {
		assert.equal(p.parse("1 Makabisi 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabisi 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (leh)", () => {
		const samples = [
			"1 Makabisi 1:1",
			"1. Makabisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (leh)", () => {
		assert.equal(p.parse("2 Makabisi 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabisi 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (leh)", () => {
		const samples = [
			"2 Makabisi 1:1",
			"2. Makabisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (leh)", () => {
		assert.equal(p.parse("EsitaG 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("EsitG 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (leh)", () => {
		const samples = [
			"EsitaG 1:1",
			"EsitG 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (leh)", () => {
		assert.equal(p.parse("Danyele (PrAzar) 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (leh)", () => {
		const samples = [
			"Danyele (PrAzar) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (leh)", () => {
		assert.equal(p.parse("Danyele (SgThree) 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (leh)", () => {
		const samples = [
			"Danyele (SgThree) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (leh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (leh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Joni - 3 Joni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Joni – 3 Joni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Joni — 3 Joni").osis(), "1John.1-3John.1");
	});
});
