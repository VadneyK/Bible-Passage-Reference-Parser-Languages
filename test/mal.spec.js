import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mal.js";

describe("Localized book Gen (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mal)", () => {
		assert.equal(p.parse("ഉൽപ്പത്തി 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ഉല്പത്തി 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ഉൽപത്തി 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ഉല്പ. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ഉൽ. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mal)", () => {
		const samples = [
			"ഉൽപ്പത്തി 1:1",
			"ഉല്പത്തി 1:1",
			"Genesis 1:1",
			"ഉൽപത്തി 1:1",
			"ഉല്പ. 1:1",
			"Gen. 1:1",
			"ഉൽ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mal)", () => {
		assert.equal(p.parse("പുറപ്പാടു 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("പുറപ്പാട് 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("പുറ. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mal)", () => {
		const samples = [
			"പുറപ്പാടു 1:1",
			"പുറപ്പാട് 1:1",
			"Exodus 1:1",
			"പുറ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mal)", () => {
		assert.equal(p.parse("ലേവ്യാപുസ്തകം 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ലേവ്യപുസ്തകം 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leviticus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ലേവ്യാ. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ലേവ്യ. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ലേവ്യ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mal)", () => {
		const samples = [
			"ലേവ്യാപുസ്തകം 1:1",
			"ലേവ്യപുസ്തകം 1:1",
			"Leviticus 1:1",
			"ലേവ്യാ. 1:1",
			"ലേവ്യ. 1:1",
			"ലേവ്യ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mal)", () => {
		assert.equal(p.parse("സംഖ്യാപുസ്തകം 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numbers 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("സംഖ്യാ. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("സംഖ്യ. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("സംഖ്യാ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("സംഖ്യ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mal)", () => {
		const samples = [
			"സംഖ്യാപുസ്തകം 1:1",
			"Numbers 1:1",
			"സംഖ്യാ. 1:1",
			"സംഖ്യ. 1:1",
			"സംഖ്യാ 1:1",
			"സംഖ്യ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mal)", () => {
		assert.equal(p.parse("വിലാപങ്ങൾ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ṭah Hla 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("വിലാ. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ṭah. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mal)", () => {
		const samples = [
			"വിലാപങ്ങൾ 1:1",
			"Ṭah Hla 1:1",
			"വിലാ. 1:1",
			"Ṭah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mal)", () => {
		assert.equal(p.parse("വെളിപ്പാടു 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("വെളിപ്പാട് 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Thupuan 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Thup. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("വെളി. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mal)", () => {
		const samples = [
			"വെളിപ്പാടു 1:1",
			"വെളിപ്പാട് 1:1",
			"Thupuan 1:1",
			"Thup. 1:1",
			"വെളി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mal)", () => {
		assert.equal(p.parse("ആവർത്തനപുസ്തകം 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronomy 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ആവർത്തനം 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ആവർ. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ആവ. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mal)", () => {
		const samples = [
			"ആവർത്തനപുസ്തകം 1:1",
			"Deuteronomy 1:1",
			"ആവർത്തനം 1:1",
			"ആവർ. 1:1",
			"ആവ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (mal)", () => {
		assert.equal(p.parse("Josua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("യോശു. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("യോശുവ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (mal)", () => {
		const samples = [
			"Josua 1:1",
			"യോശു. 1:1",
			"യോശുവ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (mal)", () => {
		assert.equal(p.parse("ന്യായാധിപന്മാർ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Roreltute 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ന്യായാ. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (mal)", () => {
		const samples = [
			"ന്യായാധിപന്മാർ 1:1",
			"Roreltute 1:1",
			"ന്യായാ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mal)", () => {
		assert.equal(p.parse("രൂത്ത്. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("രൂത്ത് 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruthi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut. 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mal)", () => {
		const samples = [
			"രൂത്ത്. 1:1",
			"രൂത്ത് 1:1",
			"Ruthi 1:1",
			"Rut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (mal)", () => {
		assert.equal(p.parse("യെശയ്യാവു 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("യെശയ്യാവ് 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("യെശ. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (mal)", () => {
		const samples = [
			"യെശയ്യാവു 1:1",
			"യെശയ്യാവ് 1:1",
			"Isaia 1:1",
			"യെശ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (mal)", () => {
		assert.equal(p.parse("1 Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ശമുവേൽ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ശമൂവേൽ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ശമു. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ശമൂ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ശമുവേൽ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ശമൂവേൽ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ശമു. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ശമൂ. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (mal)", () => {
		const samples = [
			"1 Samuela 1:1",
			"1 ശമുവേൽ 1:1",
			"1 ശമൂവേൽ 1:1",
			"1 ശമു. 1:1",
			"1 ശമൂ. 1:1",
			"1. Samuela 1:1",
			"1. ശമുവേൽ 1:1",
			"1. ശമൂവേൽ 1:1",
			"1. ശമു. 1:1",
			"1. ശമൂ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (mal)", () => {
		assert.equal(p.parse("2 Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ശമുവേൽ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ശമൂവേൽ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ശമു. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ശമൂ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ശമുവേൽ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ശമൂവേൽ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ശമു. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ശമൂ. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (mal)", () => {
		const samples = [
			"2 Samuela 1:1",
			"2 ശമുവേൽ 1:1",
			"2 ശമൂവേൽ 1:1",
			"2 ശമു. 1:1",
			"2 ശമൂ. 1:1",
			"2. Samuela 1:1",
			"2. ശമുവേൽ 1:1",
			"2. ശമൂവേൽ 1:1",
			"2. ശമു. 1:1",
			"2. ശമൂ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (mal)", () => {
		assert.equal(p.parse("1 രാജാക്കന്മാർ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Lalte 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 രാജാ. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. രാജാക്കന്മാർ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Lalte 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. രാജാ. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (mal)", () => {
		const samples = [
			"1 രാജാക്കന്മാർ 1:1",
			"1 Lalte 1:1",
			"1 രാജാ. 1:1",
			"1. രാജാക്കന്മാർ 1:1",
			"1. Lalte 1:1",
			"1. രാജാ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (mal)", () => {
		assert.equal(p.parse("2 രാജാക്കന്മാർ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Lalte 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 രാജാ. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. രാജാക്കന്മാർ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Lalte 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. രാജാ. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (mal)", () => {
		const samples = [
			"2 രാജാക്കന്മാർ 1:1",
			"2 Lalte 1:1",
			"2 രാജാ. 1:1",
			"2. രാജാക്കന്മാർ 1:1",
			"2. Lalte 1:1",
			"2. രാജാ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (mal)", () => {
		assert.equal(p.parse("1 ദിനവൃത്താന്തം 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Chronicle 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ദിന. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ദിനവൃത്താന്തം 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Chronicle 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ദിന. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (mal)", () => {
		const samples = [
			"1 ദിനവൃത്താന്തം 1:1",
			"1 Chronicle 1:1",
			"1 ദിന. 1:1",
			"1. ദിനവൃത്താന്തം 1:1",
			"1. Chronicle 1:1",
			"1. ദിന. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (mal)", () => {
		assert.equal(p.parse("2 ദിനവൃത്താന്തം 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Chronicle 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ദിന. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ദിനവൃത്താന്തം 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Chronicle 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ദിന. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (mal)", () => {
		const samples = [
			"2 ദിനവൃത്താന്തം 1:1",
			"2 Chronicle 1:1",
			"2 ദിന. 1:1",
			"2. ദിനവൃത്താന്തം 1:1",
			"2. Chronicle 1:1",
			"2. ദിന. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (mal)", () => {
		assert.equal(p.parse("എസ്രാ. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("എസ്രാ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (mal)", () => {
		const samples = [
			"എസ്രാ. 1:1",
			"എസ്രാ 1:1",
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (mal)", () => {
		assert.equal(p.parse("നെഹെമ്യാവു 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("നെഹെമ്യാവ് 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("നെഹെ. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("നെഹ. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (mal)", () => {
		const samples = [
			"നെഹെമ്യാവു 1:1",
			"നെഹെമ്യാവ് 1:1",
			"Nehemia 1:1",
			"നെഹെ. 1:1",
			"നെഹ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mal)", () => {
		assert.equal(p.parse("Estheri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("എസ്ഥേ. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("എസ്ഥേർ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mal)", () => {
		const samples = [
			"Estheri 1:1",
			"എസ്ഥേ. 1:1",
			"എസ്ഥേർ 1:1",
			"Est. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mal)", () => {
		assert.equal(p.parse("ഇയ്യോബ് 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ഇയ്യോ. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Joba 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mal)", () => {
		const samples = [
			"ഇയ്യോബ് 1:1",
			"ഇയ്യോ. 1:1",
			"Job. 1:1",
			"Joba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mal)", () => {
		assert.equal(p.parse("സങ്കീർത്തനങ്ങൾ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("സങ്കീ. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sam 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mal)", () => {
		const samples = [
			"സങ്കീർത്തനങ്ങൾ 1:1",
			"സങ്കീ. 1:1",
			"Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mal)", () => {
		assert.equal(p.parse("സദൃശവാക്യങ്ങൾ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Thufingte 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Thuf. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("സദൃ. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mal)", () => {
		const samples = [
			"സദൃശവാക്യങ്ങൾ 1:1",
			"Thufingte 1:1",
			"Thuf. 1:1",
			"സദൃ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mal)", () => {
		assert.equal(p.parse("സഭാപ്രസംഗി 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Thuhriltu 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Thuh. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("സഭാ. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mal)", () => {
		const samples = [
			"സഭാപ്രസംഗി 1:1",
			"Thuhriltu 1:1",
			"Thuh. 1:1",
			"സഭാ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mal)", () => {
		assert.equal(p.parse("Hla Chhuanvâwr 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ഉത്തമഗീതം 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ഉത്ത. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hla. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mal)", () => {
		const samples = [
			"Hla Chhuanvâwr 1:1",
			"ഉത്തമഗീതം 1:1",
			"ഉത്ത. 1:1",
			"Hla. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (mal)", () => {
		assert.equal(p.parse("യിരെമ്യാവു 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("യിരെമ്യാവ് 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("യിരെ. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("യിര. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (mal)", () => {
		const samples = [
			"യിരെമ്യാവു 1:1",
			"യിരെമ്യാവ് 1:1",
			"Jeremia 1:1",
			"യിരെ. 1:1",
			"യിര. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mal)", () => {
		assert.equal(p.parse("യെഹെസ്കേൽ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekiela 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("യെഹെ. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("യെഹ. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mal)", () => {
		const samples = [
			"യെഹെസ്കേൽ 1:1",
			"Ezekiela 1:1",
			"യെഹെ. 1:1",
			"യെഹ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mal)", () => {
		assert.equal(p.parse("Daniela 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ദാനീയേൽ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ദാനി. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ദാനീ. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mal)", () => {
		const samples = [
			"Daniela 1:1",
			"ദാനീയേൽ 1:1",
			"ദാനി. 1:1",
			"ദാനീ. 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (mal)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ഹോശേ. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ഹോശേയ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ഹോശ. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (mal)", () => {
		const samples = [
			"Hosea 1:1",
			"ഹോശേ. 1:1",
			"ഹോശേയ 1:1",
			"Hos. 1:1",
			"ഹോശ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (mal)", () => {
		assert.equal(p.parse("Joel. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joela 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("യോവേ. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("യോവേൽ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (mal)", () => {
		const samples = [
			"Joel. 1:1",
			"Joela 1:1",
			"യോവേ. 1:1",
			"യോവേൽ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (mal)", () => {
		assert.equal(p.parse("Amos. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amosa 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ആമോസ് 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ആമോ. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (mal)", () => {
		const samples = [
			"Amos. 1:1",
			"Amosa 1:1",
			"ആമോസ് 1:1",
			"ആമോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (mal)", () => {
		assert.equal(p.parse("ഓബദ്യാവു 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ഓബദ്യാവ് 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ഒബ. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ഓബ. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (mal)", () => {
		const samples = [
			"ഓബദ്യാവു 1:1",
			"ഓബദ്യാവ് 1:1",
			"Obadia 1:1",
			"Oba. 1:1",
			"ഒബ. 1:1",
			"ഓബ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mal)", () => {
		assert.equal(p.parse("Jon. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("യോന. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("യോനാ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mal)", () => {
		const samples = [
			"Jon. 1:1",
			"Jona 1:1",
			"യോന. 1:1",
			"യോനാ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (mal)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("മീഖ. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("മീഖാ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (mal)", () => {
		const samples = [
			"Mika 1:1",
			"മീഖ. 1:1",
			"മീഖാ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (mal)", () => {
		assert.equal(p.parse("Nahuma 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("നഹു. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("നഹൂം 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (mal)", () => {
		const samples = [
			"Nahuma 1:1",
			"Nah. 1:1",
			"നഹു. 1:1",
			"നഹൂം 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (mal)", () => {
		assert.equal(p.parse("ഹബക്കൂക്ക് 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuka 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ഹബക്കൂക് 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ഹബക്കൂൿ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ഹബ. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (mal)", () => {
		const samples = [
			"ഹബക്കൂക്ക് 1:1",
			"Habakuka 1:1",
			"ഹബക്കൂക് 1:1",
			"ഹബക്കൂൿ 1:1",
			"Hab. 1:1",
			"ഹബ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (mal)", () => {
		assert.equal(p.parse("സെഫന്യാവു 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("സെഫന്യാവ് 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("സെഫ. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (mal)", () => {
		const samples = [
			"സെഫന്യാവു 1:1",
			"സെഫന്യാവ് 1:1",
			"Zefania 1:1",
			"Zef. 1:1",
			"സെഫ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (mal)", () => {
		assert.equal(p.parse("ഹഗ്ഗായി 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagaia 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ഹഗ്ഗാ. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (mal)", () => {
		const samples = [
			"ഹഗ്ഗായി 1:1",
			"Hagaia 1:1",
			"ഹഗ്ഗാ. 1:1",
			"Hag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (mal)", () => {
		assert.equal(p.parse("സെഖര്യാവു 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("സെഖര്യാവ് 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("സെഖ. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (mal)", () => {
		const samples = [
			"സെഖര്യാവു 1:1",
			"സെഖര്യാവ് 1:1",
			"Zakaria 1:1",
			"Zak. 1:1",
			"സെഖ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (mal)", () => {
		assert.equal(p.parse("Malakia 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("മലാഖി 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("മലാ. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (mal)", () => {
		const samples = [
			"Malakia 1:1",
			"മലാഖി 1:1",
			"Mal. 1:1",
			"മലാ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mal)", () => {
		assert.equal(p.parse("Mathaia 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("മത്തായി 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("മത്താ. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("മത്താ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mal)", () => {
		const samples = [
			"Mathaia 1:1",
			"മത്തായി 1:1",
			"മത്താ. 1:1",
			"മത്താ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mal)", () => {
		assert.equal(p.parse("മർക്കൊസ് 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("മർക്കോസ് 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("മർക്കൊ. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("മർക്കോ. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("മർക്കൊ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("മർ. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mal)", () => {
		const samples = [
			"മർക്കൊസ് 1:1",
			"മർക്കോസ് 1:1",
			"മർക്കൊ. 1:1",
			"മർക്കോ. 1:1",
			"മർക്കൊ 1:1",
			"Marka 1:1",
			"മർ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mal)", () => {
		assert.equal(p.parse("ലൂക്കൊസ് 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ലൂക്കോസ് 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ലൂക്കൊ. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ലൂക്കോ. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ലൂക്കൊ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mal)", () => {
		const samples = [
			"ലൂക്കൊസ് 1:1",
			"ലൂക്കോസ് 1:1",
			"ലൂക്കൊ. 1:1",
			"ലൂക്കോ. 1:1",
			"ലൂക്കൊ 1:1",
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mal)", () => {
		assert.equal(p.parse("3. യോഹന്നാൻ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 യോഹന്നാൻ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 യോഹ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mal)", () => {
		const samples = [
			"3. യോഹന്നാൻ 1:1",
			"3 യോഹന്നാൻ 1:1",
			"3 Johana 1:1",
			"3 യോഹ. 1:1",
			"3 Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mal)", () => {
		assert.equal(p.parse("1 യോഹന്നാൻ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 യോഹ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. യോഹന്നാൻ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. യോഹ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mal)", () => {
		const samples = [
			"1 യോഹന്നാൻ 1:1",
			"1 Johana 1:1",
			"1 യോഹ. 1:1",
			"1 Jn. 1:1",
			"1. യോഹന്നാൻ 1:1",
			"1. Johana 1:1",
			"1. യോഹ. 1:1",
			"1. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mal)", () => {
		assert.equal(p.parse("2 യോഹന്നാൻ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 യോഹ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. യോഹന്നാൻ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. യോഹ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mal)", () => {
		const samples = [
			"2 യോഹന്നാൻ 1:1",
			"2 Johana 1:1",
			"2 യോഹ. 1:1",
			"2 Jn. 1:1",
			"2. യോഹന്നാൻ 1:1",
			"2. Johana 1:1",
			"2. യോഹ. 1:1",
			"2. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mal)", () => {
		assert.equal(p.parse("യോഹന്നാൻ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("യോഹ. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mal)", () => {
		const samples = [
			"യോഹന്നാൻ 1:1",
			"Johana 1:1",
			"യോഹ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mal)", () => {
		assert.equal(p.parse("അപ്പൊ. പ്രവൃത്തികൾ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("അപ്പോ.പ്രവൃത്തികൾ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("അപ്പോ. പ്ര. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("പ്രവൃത്തികൾ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tirhkohte 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("അ.പ്ര. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mal)", () => {
		const samples = [
			"അപ്പൊ. പ്രവൃത്തികൾ 1:1",
			"അപ്പോ.പ്രവൃത്തികൾ 1:1",
			"അപ്പോ. പ്ര. 1:1",
			"പ്രവൃത്തികൾ 1:1",
			"Tirhkohte 1:1",
			"അ.പ്ര. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mal)", () => {
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("റോമ. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("റോമർ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mal)", () => {
		const samples = [
			"Rom. 1:1",
			"റോമ. 1:1",
			"റോമർ 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mal)", () => {
		assert.equal(p.parse("1 കൊരിന്ത്യർ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinth 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 കൊരി. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. കൊരിന്ത്യർ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinth 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. കൊരി. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mal)", () => {
		const samples = [
			"1 കൊരിന്ത്യർ 1:1",
			"1 Korinth 1:1",
			"1 കൊരി. 1:1",
			"1. കൊരിന്ത്യർ 1:1",
			"1. Korinth 1:1",
			"1. കൊരി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mal)", () => {
		assert.equal(p.parse("2 കൊരിന്ത്യർ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinth 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 കൊരി. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. കൊരിന്ത്യർ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinth 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. കൊരി. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mal)", () => {
		const samples = [
			"2 കൊരിന്ത്യർ 1:1",
			"2 Korinth 1:1",
			"2 കൊരി. 1:1",
			"2. കൊരിന്ത്യർ 1:1",
			"2. Korinth 1:1",
			"2. കൊരി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mal)", () => {
		assert.equal(p.parse("കൊലൊസ്സ്യർ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("കൊലോസ്യർ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("കൊലൊ. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("കൊലോ. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mal)", () => {
		const samples = [
			"കൊലൊസ്സ്യർ 1:1",
			"കൊലോസ്യർ 1:1",
			"Kolosa 1:1",
			"കൊലൊ. 1:1",
			"കൊലോ. 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mal)", () => {
		assert.equal(p.parse("Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ഗലാത്യർ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ഗലാ. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mal)", () => {
		const samples = [
			"Galatia 1:1",
			"ഗലാത്യർ 1:1",
			"Gal. 1:1",
			"ഗലാ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mal)", () => {
		assert.equal(p.parse("എഫെസ്യർ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("എഫേസ്യർ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("എഫെ. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("എഫേ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mal)", () => {
		const samples = [
			"എഫെസ്യർ 1:1",
			"എഫേസ്യർ 1:1",
			"Efesi 1:1",
			"Efe. 1:1",
			"എഫെ. 1:1",
			"എഫേ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mal)", () => {
		assert.equal(p.parse("ഫിലിപ്പിയർ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ഫിലി. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mal)", () => {
		const samples = [
			"ഫിലിപ്പിയർ 1:1",
			"Filipi 1:1",
			"ഫിലി. 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mal)", () => {
		assert.equal(p.parse("1 തെസ്സലൊനീക്യർ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 തെസ്സലോനിക്യർ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 തെസ്സ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. തെസ്സലൊനീക്യർ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. തെസ്സലോനിക്യർ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. തെസ്സ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thes. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mal)", () => {
		const samples = [
			"1 തെസ്സലൊനീക്യർ 1:1",
			"1 തെസ്സലോനിക്യർ 1:1",
			"1 Thesalonika 1:1",
			"1 തെസ്സ. 1:1",
			"1 Thes. 1:1",
			"1. തെസ്സലൊനീക്യർ 1:1",
			"1. തെസ്സലോനിക്യർ 1:1",
			"1. Thesalonika 1:1",
			"1. തെസ്സ. 1:1",
			"1. Thes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mal)", () => {
		assert.equal(p.parse("2 തെസ്സലൊനീക്യർ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 തെസ്സലോനിക്യർ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 തെസ്സ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. തെസ്സലൊനീക്യർ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. തെസ്സലോനിക്യർ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. തെസ്സ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thes. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mal)", () => {
		const samples = [
			"2 തെസ്സലൊനീക്യർ 1:1",
			"2 തെസ്സലോനിക്യർ 1:1",
			"2 Thesalonika 1:1",
			"2 തെസ്സ. 1:1",
			"2 Thes. 1:1",
			"2. തെസ്സലൊനീക്യർ 1:1",
			"2. തെസ്സലോനിക്യർ 1:1",
			"2. Thesalonika 1:1",
			"2. തെസ്സ. 1:1",
			"2. Thes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mal)", () => {
		assert.equal(p.parse("1 തിമോത്തിയോസ് 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 തിമൊഥെയൊസ് 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timothea 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 തിമൊ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 തിമോ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. തിമോത്തിയോസ് 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. തിമൊഥെയൊസ് 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothea 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. തിമൊ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. തിമോ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mal)", () => {
		const samples = [
			"1 തിമോത്തിയോസ് 1:1",
			"1 തിമൊഥെയൊസ് 1:1",
			"1 Timothea 1:1",
			"1 തിമൊ. 1:1",
			"1 തിമോ. 1:1",
			"1 Tim. 1:1",
			"1. തിമോത്തിയോസ് 1:1",
			"1. തിമൊഥെയൊസ് 1:1",
			"1. Timothea 1:1",
			"1. തിമൊ. 1:1",
			"1. തിമോ. 1:1",
			"1. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mal)", () => {
		assert.equal(p.parse("2 തിമോത്തിയോസ് 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 തിമൊഥെയൊസ് 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timothea 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 തിമൊ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 തിമോ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. തിമോത്തിയോസ് 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. തിമൊഥെയൊസ് 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothea 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. തിമൊ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. തിമോ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mal)", () => {
		const samples = [
			"2 തിമോത്തിയോസ് 1:1",
			"2 തിമൊഥെയൊസ് 1:1",
			"2 Timothea 1:1",
			"2 തിമൊ. 1:1",
			"2 തിമോ. 1:1",
			"2 Tim. 1:1",
			"2. തിമോത്തിയോസ് 1:1",
			"2. തിമൊഥെയൊസ് 1:1",
			"2. Timothea 1:1",
			"2. തിമൊ. 1:1",
			"2. തിമോ. 1:1",
			"2. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mal)", () => {
		assert.equal(p.parse("തീത്തൊസിന് 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("തീത്തൊസ് 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("തീത്തോസ് 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("തീത്തൊ. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("തീത്തോ. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("തീത്തൊ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tita 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mal)", () => {
		const samples = [
			"തീത്തൊസിന് 1:1",
			"തീത്തൊസ് 1:1",
			"തീത്തോസ് 1:1",
			"തീത്തൊ. 1:1",
			"തീത്തോ. 1:1",
			"തീത്തൊ 1:1",
			"Tit. 1:1",
			"Tita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mal)", () => {
		assert.equal(p.parse("Filemona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ഫിലേമൊന് 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ഫിലേമോൻ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ഫിലേ. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mal)", () => {
		const samples = [
			"Filemona 1:1",
			"ഫിലേമൊന് 1:1",
			"ഫിലേമോൻ 1:1",
			"File. 1:1",
			"ഫിലേ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mal)", () => {
		assert.equal(p.parse("എബ്രായർ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrai 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("എബ്രാ. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mal)", () => {
		const samples = [
			"എബ്രായർ 1:1",
			"Hebrai 1:1",
			"എബ്രാ. 1:1",
			"Heb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mal)", () => {
		assert.equal(p.parse("യാക്കോബ് 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("യാക്കോ. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakoba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mal)", () => {
		const samples = [
			"യാക്കോബ് 1:1",
			"യാക്കോ. 1:1",
			"Jakoba 1:1",
			"Jak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mal)", () => {
		assert.equal(p.parse("1 പത്രൊസ് 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 പത്രോസ് 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petera 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 പത്രൊ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 പത്രോ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. പത്രൊസ് 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. പത്രോസ് 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petera 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. പത്രൊ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. പത്രോ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mal)", () => {
		const samples = [
			"1 പത്രൊസ് 1:1",
			"1 പത്രോസ് 1:1",
			"1 Petera 1:1",
			"1 പത്രൊ. 1:1",
			"1 പത്രോ. 1:1",
			"1 Pet. 1:1",
			"1. പത്രൊസ് 1:1",
			"1. പത്രോസ് 1:1",
			"1. Petera 1:1",
			"1. പത്രൊ. 1:1",
			"1. പത്രോ. 1:1",
			"1. Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mal)", () => {
		assert.equal(p.parse("2 പത്രൊസ് 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 പത്രോസ് 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petera 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 പത്രൊ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 പത്രോ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. പത്രൊസ് 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. പത്രോസ് 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petera 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. പത്രൊ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. പത്രോ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mal)", () => {
		const samples = [
			"2 പത്രൊസ് 1:1",
			"2 പത്രോസ് 1:1",
			"2 Petera 1:1",
			"2 പത്രൊ. 1:1",
			"2 പത്രോ. 1:1",
			"2 Pet. 1:1",
			"2. പത്രൊസ് 1:1",
			"2. പത്രോസ് 1:1",
			"2. Petera 1:1",
			"2. പത്രൊ. 1:1",
			"2. പത്രോ. 1:1",
			"2. Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mal)", () => {
		assert.equal(p.parse("യൂദാ. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("യൂദാ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mal)", () => {
		const samples = [
			"യൂദാ. 1:1",
			"Jud. 1:1",
			"Juda 1:1",
			"യൂദാ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mal)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 യോഹന്നാൻ - 3. യോഹന്നാൻ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 യോഹന്നാൻ – 3. യോഹന്നാൻ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 യോഹന്നാൻ — 3. യോഹന്നാൻ").osis(), "1John.1-3John.1");
	});
});
