import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tso.js";

describe("Localized book Gen (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tso)", () => {
		assert.equal(p.parse("Genesa 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tso)", () => {
		const samples = [
			"Genesa 1:1",
			"Gen. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tso)", () => {
		assert.equal(p.parse("Eksoda 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eks. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tso)", () => {
		const samples = [
			"Eksoda 1:1",
			"Eks. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (tso)", () => {
		assert.equal(p.parse("Bele ni Dragona 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel. 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (tso)", () => {
		const samples = [
			"Bele ni Dragona 1:1",
			"Bel. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tso)", () => {
		assert.equal(p.parse("Levhitika 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levh. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tso)", () => {
		const samples = [
			"Levhitika 1:1",
			"Levh. 1:1",
			"Lev. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tso)", () => {
		assert.equal(p.parse("Tinhlayo 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Tinhl. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tso)", () => {
		const samples = [
			"Tinhlayo 1:1",
			"Tinhl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (tso)", () => {
		assert.equal(p.parse("Siraka 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir. 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (tso)", () => {
		const samples = [
			"Siraka 1:1",
			"Sir. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (tso)", () => {
		assert.equal(p.parse("Vutlhari 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Vutlh. 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (tso)", () => {
		const samples = [
			"Vutlhari 1:1",
			"Vutlh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tso)", () => {
		assert.equal(p.parse("Swirilo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Swir. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tso)", () => {
		const samples = [
			"Swirilo 1:1",
			"Swir. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (tso)", () => {
		assert.equal(p.parse("Papila ra Yeremiya 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("PapYer. 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (tso)", () => {
		const samples = [
			"Papila ra Yeremiya 1:1",
			"PapYer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tso)", () => {
		assert.equal(p.parse("Nhlavutelo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Nhlav. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tso)", () => {
		const samples = [
			"Nhlavutelo 1:1",
			"Nhlav. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tso)", () => {
		assert.equal(p.parse("Deuteronoma 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deteronoma 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Duteronoma 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dut. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tso)", () => {
		const samples = [
			"Deuteronoma 1:1",
			"Deteronoma 1:1",
			"Duteronoma 1:1",
			"Dut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tso)", () => {
		assert.equal(p.parse("Yoxuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yox. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tso)", () => {
		const samples = [
			"Yoxuwa 1:1",
			"Yox. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tso)", () => {
		assert.equal(p.parse("Vaavanyisi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Vaav. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tso)", () => {
		const samples = [
			"Vaavanyisi 1:1",
			"Vaav. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tso)", () => {
		assert.equal(p.parse("Rhuti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rhu. 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tso)", () => {
		const samples = [
			"Rhuti 1:1",
			"Rhu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tso)", () => {
		assert.equal(p.parse("Esaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Es. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tso)", () => {
		const samples = [
			"Esaya 1:1",
			"Es. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tso)", () => {
		assert.equal(p.parse("1 Samuwele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samiele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuwele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samiele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuwele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samiele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuwele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samiele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tso)", () => {
		const samples = [
			"1 Samuwele 1:1",
			"1 Samiele 1:1",
			"1 Sam. 1:1",
			"1. Samuwele 1:1",
			"1. Samiele 1:1",
			"1. Sam. 1:1",
			"I Samuwele 1:1",
			"I Samiele 1:1",
			"I Sam. 1:1",
			"I. Samuwele 1:1",
			"I. Samiele 1:1",
			"I. Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tso)", () => {
		assert.equal(p.parse("2 Samuwele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samiele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuwele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samiele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuwele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samiele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuwele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samiele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tso)", () => {
		const samples = [
			"2 Samuwele 1:1",
			"2 Samiele 1:1",
			"2 Sam. 1:1",
			"2. Samuwele 1:1",
			"2. Samiele 1:1",
			"2. Sam. 1:1",
			"II Samuwele 1:1",
			"II Samiele 1:1",
			"II Sam. 1:1",
			"II. Samuwele 1:1",
			"II. Samiele 1:1",
			"II. Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tso)", () => {
		assert.equal(p.parse("1 Tihosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Tih. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Tihosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Tih. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Tihosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Tih. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Tihosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Tih. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tso)", () => {
		const samples = [
			"1 Tihosi 1:1",
			"1 Tih. 1:1",
			"1. Tihosi 1:1",
			"1. Tih. 1:1",
			"I Tihosi 1:1",
			"I Tih. 1:1",
			"I. Tihosi 1:1",
			"I. Tih. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tso)", () => {
		assert.equal(p.parse("2 Tihosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Tih. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Tihosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Tih. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Tihosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Tih. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Tihosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Tih. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tso)", () => {
		const samples = [
			"2 Tihosi 1:1",
			"2 Tih. 1:1",
			"2. Tihosi 1:1",
			"2. Tih. 1:1",
			"II Tihosi 1:1",
			"II Tih. 1:1",
			"II. Tihosi 1:1",
			"II. Tih. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tso)", () => {
		assert.equal(p.parse("1 Tikronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Tikr. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Tikronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Tikr. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Tikronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Tikr. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Tikronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Tikr. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tso)", () => {
		const samples = [
			"1 Tikronika 1:1",
			"1 Tikr. 1:1",
			"1. Tikronika 1:1",
			"1. Tikr. 1:1",
			"I Tikronika 1:1",
			"I Tikr. 1:1",
			"I. Tikronika 1:1",
			"I. Tikr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tso)", () => {
		assert.equal(p.parse("2 Tikronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Tikr. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Tikronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Tikr. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Tikronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Tikr. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Tikronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Tikr. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tso)", () => {
		const samples = [
			"2 Tikronika 1:1",
			"2 Tikr. 1:1",
			"2. Tikronika 1:1",
			"2. Tikr. 1:1",
			"II Tikronika 1:1",
			"II Tikr. 1:1",
			"II. Tikronika 1:1",
			"II. Tikr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tso)", () => {
		assert.equal(p.parse("Ezr. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tso)", () => {
		const samples = [
			"Ezr. 1:1",
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tso)", () => {
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tso)", () => {
		const samples = [
			"Nehemiya 1:1",
			"Neh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tso)", () => {
		assert.equal(p.parse("Ntirho 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yob. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yobo 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tso)", () => {
		const samples = [
			"Ntirho 1:1",
			"Yob. 1:1",
			"Yobo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tso)", () => {
		assert.equal(p.parse("Tipisalema 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Pisalema 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tso)", () => {
		const samples = [
			"Tipisalema 1:1",
			"Pisalema 1:1",
			"Ps. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (tso)", () => {
		assert.equal(p.parse("Xikhongelo xa Azariya 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Aza. 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (tso)", () => {
		const samples = [
			"Xikhongelo xa Azariya 1:1",
			"Aza. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tso)", () => {
		assert.equal(p.parse("Swivuriso 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Swiv. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tso)", () => {
		const samples = [
			"Swivuriso 1:1",
			"Swiv. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tso)", () => {
		assert.equal(p.parse("Mudyondzisi 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eklesiasta 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mudy. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tso)", () => {
		const samples = [
			"Mudyondzisi 1:1",
			"Eklesiasta 1:1",
			"Mudy. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tso)", () => {
		assert.equal(p.parse("Risimu ra Tinsimu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ris. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tso)", () => {
		const samples = [
			"Risimu ra Tinsimu 1:1",
			"Ris. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tso)", () => {
		assert.equal(p.parse("Yeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tso)", () => {
		const samples = [
			"Yeremiya 1:1",
			"Yer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tso)", () => {
		assert.equal(p.parse("Ezekiyele 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekiele 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tso)", () => {
		const samples = [
			"Ezekiyele 1:1",
			"Ezekiele 1:1",
			"Ez. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tso)", () => {
		assert.equal(p.parse("Daniyele 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniele 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tso)", () => {
		const samples = [
			"Daniyele 1:1",
			"Daniele 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tso)", () => {
		assert.equal(p.parse("Hosiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tso)", () => {
		const samples = [
			"Hosiya 1:1",
			"Hos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tso)", () => {
		assert.equal(p.parse("Yuwele 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yuw. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tso)", () => {
		const samples = [
			"Yuwele 1:1",
			"Yuw. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tso)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tso)", () => {
		const samples = [
			"Amosi 1:1",
			"Am. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tso)", () => {
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tso)", () => {
		const samples = [
			"Obadiya 1:1",
			"Ob. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tso)", () => {
		assert.equal(p.parse("Yonasi 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tso)", () => {
		const samples = [
			"Yonasi 1:1",
			"Yon. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tso)", () => {
		assert.equal(p.parse("Mikiya 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mik. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tso)", () => {
		const samples = [
			"Mikiya 1:1",
			"Mik. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tso)", () => {
		assert.equal(p.parse("Nahume 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tso)", () => {
		const samples = [
			"Nahume 1:1",
			"Nahumu 1:1",
			"Nah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tso)", () => {
		assert.equal(p.parse("Habakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tso)", () => {
		const samples = [
			"Habakuku 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tso)", () => {
		assert.equal(p.parse("Sofaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofoniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tso)", () => {
		const samples = [
			"Sofaniya 1:1",
			"Sofoniya 1:1",
			"Sof. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tso)", () => {
		assert.equal(p.parse("Hagayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tso)", () => {
		const samples = [
			"Hagayi 1:1",
			"Hag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tso)", () => {
		assert.equal(p.parse("Zakariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tso)", () => {
		const samples = [
			"Zakariya 1:1",
			"Zak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tso)", () => {
		assert.equal(p.parse("Malakiya 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tso)", () => {
		const samples = [
			"Malakiya 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tso)", () => {
		assert.equal(p.parse("Matewu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tso)", () => {
		const samples = [
			"Matewu 1:1",
			"Mat. 1:1",
			"Mt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tso)", () => {
		assert.equal(p.parse("Marka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tso)", () => {
		const samples = [
			"Marka 1:1",
			"Mar. 1:1",
			"Mk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tso)", () => {
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tso)", () => {
		const samples = [
			"Luk. 1:1",
			"Luka 1:1",
			"Lk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tso)", () => {
		assert.equal(p.parse("III Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Yohani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Yoh. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tso)", () => {
		const samples = [
			"III Yohane 1:1",
			"III Yohani 1:1",
			"3 Yohane 1:1",
			"III Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tso)", () => {
		assert.equal(p.parse("1 Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yoh. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tso)", () => {
		const samples = [
			"1 Yohane 1:1",
			"1 Yohani 1:1",
			"1 Yoh. 1:1",
			"1. Yohane 1:1",
			"1. Yohani 1:1",
			"1. Yoh. 1:1",
			"I Yohane 1:1",
			"I Yohani 1:1",
			"I Yoh. 1:1",
			"I. Yohane 1:1",
			"I. Yohani 1:1",
			"I. Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tso)", () => {
		assert.equal(p.parse("2 Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yoh. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tso)", () => {
		const samples = [
			"2 Yohane 1:1",
			"2 Yohani 1:1",
			"2 Yoh. 1:1",
			"2. Yohane 1:1",
			"2. Yohani 1:1",
			"2. Yoh. 1:1",
			"II Yohane 1:1",
			"II Yohani 1:1",
			"II Yoh. 1:1",
			"II. Yohane 1:1",
			"II. Yohani 1:1",
			"II. Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tso)", () => {
		assert.equal(p.parse("Yohane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tso)", () => {
		const samples = [
			"Yohane 1:1",
			"Yohani 1:1",
			"Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tso)", () => {
		assert.equal(p.parse("Mintirho 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Timhaka 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mint. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Timh. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tso)", () => {
		const samples = [
			"Mintirho 1:1",
			"Timhaka 1:1",
			"Mint. 1:1",
			"Timh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tso)", () => {
		assert.equal(p.parse("Va le Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Varhoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rho. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tso)", () => {
		const samples = [
			"Va le Roma 1:1",
			"Varhoma 1:1",
			"Rho. 1:1",
			"Rom. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tso)", () => {
		assert.equal(p.parse("1 Va le Korinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Vakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Va le Korinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Va le Korinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Vakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Va le Korinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Vakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tso)", () => {
		const samples = [
			"1 Va le Korinto 1:1",
			"1 Vakorinto 1:1",
			"1 Kor. 1:1",
			"1. Va le Korinto 1:1",
			"1. Vakorinto 1:1",
			"1. Kor. 1:1",
			"I Va le Korinto 1:1",
			"I Vakorinto 1:1",
			"I Kor. 1:1",
			"I. Va le Korinto 1:1",
			"I. Vakorinto 1:1",
			"I. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tso)", () => {
		assert.equal(p.parse("2 Va le Korinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Vakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Va le Korinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Va le Korinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Vakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Va le Korinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Vakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tso)", () => {
		const samples = [
			"2 Va le Korinto 1:1",
			"2 Vakorinto 1:1",
			"2 Kor. 1:1",
			"2. Va le Korinto 1:1",
			"2. Vakorinto 1:1",
			"2. Kor. 1:1",
			"II Va le Korinto 1:1",
			"II Vakorinto 1:1",
			"II Kor. 1:1",
			"II. Va le Korinto 1:1",
			"II. Vakorinto 1:1",
			"II. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tso)", () => {
		assert.equal(p.parse("Va le Kolosa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Vakolosa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tso)", () => {
		const samples = [
			"Va le Kolosa 1:1",
			"Vakolosa 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tso)", () => {
		assert.equal(p.parse("Va le Galatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Vagalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tso)", () => {
		const samples = [
			"Va le Galatiya 1:1",
			"Vagalatiya 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tso)", () => {
		assert.equal(p.parse("Va le Efesa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Vaefesa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tso)", () => {
		const samples = [
			"Va le Efesa 1:1",
			"Vaefesa 1:1",
			"Efe. 1:1",
			"Ef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tso)", () => {
		assert.equal(p.parse("Va le Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Vafilipiya 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tso)", () => {
		const samples = [
			"Va le Filipi 1:1",
			"Vafilipiya 1:1",
			"Flp. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tso)", () => {
		assert.equal(p.parse("1 Va le Thesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Vatesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Va le Thesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Vatesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Va le Thesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Vatesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Va le Thesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Vatesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tes. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tso)", () => {
		const samples = [
			"1 Va le Thesalonika 1:1",
			"1 Vatesalonika 1:1",
			"1 Thes. 1:1",
			"1 Tes. 1:1",
			"1. Va le Thesalonika 1:1",
			"1. Vatesalonika 1:1",
			"1. Thes. 1:1",
			"1. Tes. 1:1",
			"I Va le Thesalonika 1:1",
			"I Vatesalonika 1:1",
			"I Thes. 1:1",
			"I Tes. 1:1",
			"I. Va le Thesalonika 1:1",
			"I. Vatesalonika 1:1",
			"I. Thes. 1:1",
			"I. Tes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tso)", () => {
		assert.equal(p.parse("2 Va le Thesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Vatesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Va le Thesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Vatesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Va le Thesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Vatesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Va le Thesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Vatesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tes. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tso)", () => {
		const samples = [
			"2 Va le Thesalonika 1:1",
			"2 Vatesalonika 1:1",
			"2 Thes. 1:1",
			"2 Tes. 1:1",
			"2. Va le Thesalonika 1:1",
			"2. Vatesalonika 1:1",
			"2. Thes. 1:1",
			"2. Tes. 1:1",
			"II Va le Thesalonika 1:1",
			"II Vatesalonika 1:1",
			"II Thes. 1:1",
			"II Tes. 1:1",
			"II. Va le Thesalonika 1:1",
			"II. Vatesalonika 1:1",
			"II. Thes. 1:1",
			"II. Tes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tso)", () => {
		assert.equal(p.parse("1 Timotewu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotiya 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotewu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotiya 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timotewu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timotiya 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timotewu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timotiya 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tso)", () => {
		const samples = [
			"1 Timotewu 1:1",
			"1 Timotiya 1:1",
			"1 Tim. 1:1",
			"1. Timotewu 1:1",
			"1. Timotiya 1:1",
			"1. Tim. 1:1",
			"I Timotewu 1:1",
			"I Timotiya 1:1",
			"I Tim. 1:1",
			"I. Timotewu 1:1",
			"I. Timotiya 1:1",
			"I. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tso)", () => {
		assert.equal(p.parse("2 Timotewu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotiya 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotewu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotiya 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timotewu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timotiya 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timotewu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timotiya 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tso)", () => {
		const samples = [
			"2 Timotewu 1:1",
			"2 Timotiya 1:1",
			"2 Tim. 1:1",
			"2. Timotewu 1:1",
			"2. Timotiya 1:1",
			"2. Tim. 1:1",
			"II Timotewu 1:1",
			"II Timotiya 1:1",
			"II Tim. 1:1",
			"II. Timotewu 1:1",
			"II. Timotiya 1:1",
			"II. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tso)", () => {
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tso)", () => {
		const samples = [
			"Tit. 1:1",
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tso)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tso)", () => {
		const samples = [
			"Filemoni 1:1",
			"Filimoni 1:1",
			"Flm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tso)", () => {
		assert.equal(p.parse("Vaheberu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Vaheveru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hev. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tso)", () => {
		const samples = [
			"Vaheberu 1:1",
			"Vaheveru 1:1",
			"Heb. 1:1",
			"Hev. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tso)", () => {
		assert.equal(p.parse("Yakobe 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tso)", () => {
		const samples = [
			"Yakobe 1:1",
			"Yakobo 1:1",
			"Yak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tso)", () => {
		assert.equal(p.parse("1 Petrosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petrosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petrosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pet. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tso)", () => {
		const samples = [
			"1 Petrosi 1:1",
			"1 Petro 1:1",
			"1 Pet. 1:1",
			"1. Petrosi 1:1",
			"1. Petro 1:1",
			"1. Pet. 1:1",
			"I Petrosi 1:1",
			"I Petro 1:1",
			"I Pet. 1:1",
			"I. Petrosi 1:1",
			"I. Petro 1:1",
			"I. Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tso)", () => {
		assert.equal(p.parse("2 Petrosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petrosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petrosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pet. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tso)", () => {
		const samples = [
			"2 Petrosi 1:1",
			"2 Petro 1:1",
			"2 Pet. 1:1",
			"2. Petrosi 1:1",
			"2. Petro 1:1",
			"2. Pet. 1:1",
			"II Petrosi 1:1",
			"II Petro 1:1",
			"II Pet. 1:1",
			"II. Petrosi 1:1",
			"II. Petro 1:1",
			"II. Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tso)", () => {
		assert.equal(p.parse("Yud. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tso)", () => {
		const samples = [
			"Yud. 1:1",
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (tso)", () => {
		assert.equal(p.parse("Tobiti 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob. 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (tso)", () => {
		const samples = [
			"Tobiti 1:1",
			"Tob. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (tso)", () => {
		assert.equal(p.parse("Yuditi 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (tso)", () => {
		const samples = [
			"Yuditi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (tso)", () => {
		assert.equal(p.parse("Baruku 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar. 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (tso)", () => {
		const samples = [
			"Baruku 1:1",
			"Bar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (tso)", () => {
		assert.equal(p.parse("Susana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus. 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (tso)", () => {
		const samples = [
			"Susana 1:1",
			"Sus. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (tso)", () => {
		assert.equal(p.parse("1 Vamakabiya 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Vamakabiya 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mak. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Vamakabiya 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Mak. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Vamakabiya 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Mak. 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (tso)", () => {
		const samples = [
			"1 Vamakabiya 1:1",
			"1 Mak. 1:1",
			"1. Vamakabiya 1:1",
			"1. Mak. 1:1",
			"I Vamakabiya 1:1",
			"I Mak. 1:1",
			"I. Vamakabiya 1:1",
			"I. Mak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (tso)", () => {
		assert.equal(p.parse("2 Vamakabiya 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Vamakabiya 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mak. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Vamakabiya 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Mak. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Vamakabiya 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Mak. 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (tso)", () => {
		const samples = [
			"2 Vamakabiya 1:1",
			"2 Mak. 1:1",
			"2. Vamakabiya 1:1",
			"2. Mak. 1:1",
			"II Vamakabiya 1:1",
			"II Mak. 1:1",
			"II. Vamakabiya 1:1",
			"II. Mak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (tso)", () => {
		assert.equal(p.parse("Estere (Xigriki) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("EstG. 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (tso)", () => {
		const samples = [
			"Estere (Xigriki) 1:1",
			"EstG. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tso)", () => {
		assert.equal(p.parse("Estere 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tso)", () => {
		const samples = [
			"Estere 1:1",
			"Est. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (tso)", () => {
		assert.equal(p.parse("Risimu ra Majaha Manharhu 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (tso)", () => {
		const samples = [
			"Risimu ra Majaha Manharhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tso)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohane - III Yohane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohane – III Yohane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohane — III Yohane").osis(), "1John.1-3John.1");
	});
});
