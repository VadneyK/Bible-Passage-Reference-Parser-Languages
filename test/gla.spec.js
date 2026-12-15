import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gla.js";

describe("Localized book Gen (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gla)", () => {
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gla)", () => {
		const samples = [
			"Genesis 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (gla)", () => {
		assert.equal(p.parse("Ecsodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ecs 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (gla)", () => {
		const samples = [
			"Ecsodus 1:1",
			"Ecs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (gla)", () => {
		assert.equal(p.parse("Bhel Agus An Dragoin 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (gla)", () => {
		const samples = [
			"Bhel Agus An Dragoin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (gla)", () => {
		assert.equal(p.parse("Lebhiticus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lebh 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (gla)", () => {
		const samples = [
			"Lebhiticus 1:1",
			"Lebh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (gla)", () => {
		assert.equal(p.parse("Àireamh 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Àir 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (gla)", () => {
		const samples = [
			"Àireamh 1:1",
			"Àir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (gla)", () => {
		assert.equal(p.parse("Ecclesiasticus 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (gla)", () => {
		const samples = [
			"Ecclesiasticus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (gla)", () => {
		assert.equal(p.parse("Gliocas Sholaimh 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (gla)", () => {
		const samples = [
			"Gliocas Sholaimh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (gla)", () => {
		assert.equal(p.parse("Tuireadh Ieremiah 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Tuireadh 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Tuir. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Tuir 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (gla)", () => {
		const samples = [
			"Tuireadh Ieremiah 1:1",
			"Tuireadh 1:1",
			"Tuir. 1:1",
			"Tuir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gla)", () => {
		assert.equal(p.parse("Taisbeanandh 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Taisbeanadh 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Taisb. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Tais. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Tais 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gla)", () => {
		const samples = [
			"Taisbeanandh 1:1",
			"Taisbeanadh 1:1",
			"Taisb. 1:1",
			"Tais. 1:1",
			"Tais 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (gla)", () => {
		assert.equal(p.parse("Urnuigh Mhanasseis. 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Urnuigh Mhanasseis 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (gla)", () => {
		const samples = [
			"Urnuigh Mhanasseis. 1:1",
			"Urnuigh Mhanasseis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (gla)", () => {
		assert.equal(p.parse("Deuteronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (gla)", () => {
		const samples = [
			"Deuteronomi 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (gla)", () => {
		assert.equal(p.parse("Iosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ios 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (gla)", () => {
		const samples = [
			"Iosua 1:1",
			"Ios 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (gla)", () => {
		assert.equal(p.parse("Britheamhan 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Bri 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (gla)", () => {
		const samples = [
			"Britheamhan 1:1",
			"Bri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gla)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gla)", () => {
		const samples = [
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (gla)", () => {
		assert.equal(p.parse("1 Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Esdras 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (gla)", () => {
		const samples = [
			"1 Esdras 1:1",
			"1. Esdras 1:1",
			"I Esdras 1:1",
			"I. Esdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (gla)", () => {
		assert.equal(p.parse("2 Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Esdras 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (gla)", () => {
		const samples = [
			"2 Esdras 1:1",
			"2. Esdras 1:1",
			"II Esdras 1:1",
			"II. Esdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (gla)", () => {
		assert.equal(p.parse("Isaiah 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (gla)", () => {
		const samples = [
			"Isaiah 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (gla)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (gla)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1 Sam 1:1",
			"1. Samuel 1:1",
			"1. Sam 1:1",
			"I Samuel 1:1",
			"I Sam 1:1",
			"I. Samuel 1:1",
			"I. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (gla)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (gla)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2 Sam 1:1",
			"2. Samuel 1:1",
			"2. Sam 1:1",
			"II Samuel 1:1",
			"II Sam 1:1",
			"II. Samuel 1:1",
			"II. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (gla)", () => {
		assert.equal(p.parse("1 Rìgh 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Rìgh 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Rìgh 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Rìgh 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (gla)", () => {
		const samples = [
			"1 Rìgh 1:1",
			"1. Rìgh 1:1",
			"I Rìgh 1:1",
			"I. Rìgh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (gla)", () => {
		assert.equal(p.parse("2 Rìgh 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Rìgh 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Rìgh 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Rìgh 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (gla)", () => {
		const samples = [
			"2 Rìgh 1:1",
			"2. Rìgh 1:1",
			"II Rìgh 1:1",
			"II. Rìgh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (gla)", () => {
		assert.equal(p.parse("1 Eachdraidh 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Each 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Eachdraidh 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Each 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Eachdraidh 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Each 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Eachdraidh 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Each 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (gla)", () => {
		const samples = [
			"1 Eachdraidh 1:1",
			"1 Each 1:1",
			"1. Eachdraidh 1:1",
			"1. Each 1:1",
			"I Eachdraidh 1:1",
			"I Each 1:1",
			"I. Eachdraidh 1:1",
			"I. Each 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (gla)", () => {
		assert.equal(p.parse("2 Eachdraidh 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Each 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Eachdraidh 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Each 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Eachdraidh 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Each 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Eachdraidh 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Each 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (gla)", () => {
		const samples = [
			"2 Eachdraidh 1:1",
			"2 Each 1:1",
			"2. Eachdraidh 1:1",
			"2. Each 1:1",
			"II Eachdraidh 1:1",
			"II Each 1:1",
			"II. Eachdraidh 1:1",
			"II. Each 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (gla)", () => {
		assert.equal(p.parse("Esra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (gla)", () => {
		const samples = [
			"Esra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (gla)", () => {
		assert.equal(p.parse("Nehemiah 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (gla)", () => {
		const samples = [
			"Nehemiah 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (gla)", () => {
		assert.equal(p.parse("Esteir 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (gla)", () => {
		const samples = [
			"Esteir 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (gla)", () => {
		assert.equal(p.parse("Iob 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (gla)", () => {
		const samples = [
			"Iob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (gla)", () => {
		assert.equal(p.parse("Sailm Dhaibhidh 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sailm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salm 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (gla)", () => {
		const samples = [
			"Sailm Dhaibhidh 1:1",
			"Sailm 1:1",
			"Salm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (gla)", () => {
		assert.equal(p.parse("Gnàth-fhacal 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Gnath-fhocal 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Gnàth‐fhacal 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Gnath-fhoc 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Gnà 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (gla)", () => {
		const samples = [
			"Gnàth-fhacal 1:1",
			"Gnath-fhocal 1:1",
			"Gnàth‐fhacal 1:1",
			"Gnath-fhoc 1:1",
			"Gnà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (gla)", () => {
		assert.equal(p.parse("Eclesiastes 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecles. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecl 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (gla)", () => {
		const samples = [
			"Eclesiastes 1:1",
			"Ecles. 1:1",
			"Ecl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (gla)", () => {
		assert.equal(p.parse("Oran An Triuir Chloinne Naoma 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (gla)", () => {
		const samples = [
			"Oran An Triuir Chloinne Naoma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (gla)", () => {
		assert.equal(p.parse("Dàn Sholaimh 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("DànShol 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (gla)", () => {
		const samples = [
			"Dàn Sholaimh 1:1",
			"DànShol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (gla)", () => {
		assert.equal(p.parse("Ieremiah 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ier 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (gla)", () => {
		const samples = [
			"Ieremiah 1:1",
			"Ier 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (gla)", () => {
		assert.equal(p.parse("Eseciel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Esec 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (gla)", () => {
		const samples = [
			"Eseciel 1:1",
			"Esec 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (gla)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (gla)", () => {
		const samples = [
			"Daniel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (gla)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosèa 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (gla)", () => {
		const samples = [
			"Hosea 1:1",
			"Hosèa 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (gla)", () => {
		assert.equal(p.parse("Ioel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (gla)", () => {
		const samples = [
			"Ioel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (gla)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (gla)", () => {
		const samples = [
			"Amos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (gla)", () => {
		assert.equal(p.parse("Obadiah 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (gla)", () => {
		const samples = [
			"Obadiah 1:1",
			"Obad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (gla)", () => {
		assert.equal(p.parse("Ionah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ion 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (gla)", () => {
		const samples = [
			"Ionah 1:1",
			"Ion 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (gla)", () => {
		assert.equal(p.parse("Micah 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (gla)", () => {
		const samples = [
			"Micah 1:1",
			"Mic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (gla)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (gla)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (gla)", () => {
		assert.equal(p.parse("Habacuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habac. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (gla)", () => {
		const samples = [
			"Habacuc 1:1",
			"Habac. 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (gla)", () => {
		assert.equal(p.parse("Sephaniah 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Seph 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (gla)", () => {
		const samples = [
			"Sephaniah 1:1",
			"Seph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (gla)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (gla)", () => {
		const samples = [
			"Hagai 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (gla)", () => {
		assert.equal(p.parse("Sechariah 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sech 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (gla)", () => {
		const samples = [
			"Sechariah 1:1",
			"Sech 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (gla)", () => {
		assert.equal(p.parse("Malachi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (gla)", () => {
		const samples = [
			"Malachi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gla)", () => {
		assert.equal(p.parse("Soisgeul Mhata 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("N. Matu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mata 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gla)", () => {
		const samples = [
			"Soisgeul Mhata 1:1",
			"N. Matu 1:1",
			"Mat. 1:1",
			"Mata 1:1",
			"Matu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gla)", () => {
		assert.equal(p.parse("N. Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marcas 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marcus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gla)", () => {
		const samples = [
			"N. Marc 1:1",
			"Marcas 1:1",
			"Marcus 1:1",
			"Marc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gla)", () => {
		assert.equal(p.parse("Soisgeul Lucais 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("N. Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lùcas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lùc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gla)", () => {
		const samples = [
			"Soisgeul Lucais 1:1",
			"N. Luc 1:1",
			"Lùcas 1:1",
			"Luc. 1:1",
			"Luc 1:1",
			"Lùc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gla)", () => {
		assert.equal(p.parse("III Eoin 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Eoin 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Eòin 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gla)", () => {
		const samples = [
			"III Eoin 1:1",
			"3 Eoin 1:1",
			"3 Eòin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gla)", () => {
		assert.equal(p.parse("Soisgeul Eòin 1:1").osis(), "John.1.1");
		assert.equal(p.parse("N. Eoin 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Eoin 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Eòin 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gla)", () => {
		const samples = [
			"Soisgeul Eòin 1:1",
			"N. Eoin 1:1",
			"Eoin 1:1",
			"Eòin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gla)", () => {
		assert.equal(p.parse("1 Eoin 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Eòin 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Eoin 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Eòin 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Eoin 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Eòin 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Eoin 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Eòin 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gla)", () => {
		const samples = [
			"1 Eoin 1:1",
			"1 Eòin 1:1",
			"1. Eoin 1:1",
			"1. Eòin 1:1",
			"I Eoin 1:1",
			"I Eòin 1:1",
			"I. Eoin 1:1",
			"I. Eòin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gla)", () => {
		assert.equal(p.parse("2 Eoin 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Eòin 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Eoin 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Eòin 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Eoin 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Eòin 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Eoin 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Eòin 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gla)", () => {
		const samples = [
			"2 Eoin 1:1",
			"2 Eòin 1:1",
			"2. Eoin 1:1",
			"2. Eòin 1:1",
			"II Eoin 1:1",
			"II Eòin 1:1",
			"II. Eoin 1:1",
			"II. Eòin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gla)", () => {
		assert.equal(p.parse("Gnìomharan 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gniomhan 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gnìomhan 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gniomh. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gnìomh. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gnìo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gla)", () => {
		const samples = [
			"Gnìomharan 1:1",
			"Gniomhan 1:1",
			"Gnìomhan 1:1",
			"Gniomh. 1:1",
			"Gnìomh. 1:1",
			"Gnìo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gla)", () => {
		assert.equal(p.parse("Romanaich 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ròmanaich 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ròmanach 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ròm. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ròm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gla)", () => {
		const samples = [
			"Romanaich 1:1",
			"Ròmanaich 1:1",
			"Ròmanach 1:1",
			"Rom. 1:1",
			"Ròm. 1:1",
			"Ròm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gla)", () => {
		assert.equal(p.parse("1 Corintianaich 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corintianach 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Chorint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Chor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintianaich 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintianach 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Chorint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Chor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corintianaich 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corintianach 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Chorint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Chor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corintianaich 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corintianach 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Chorint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Chor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gla)", () => {
		const samples = [
			"1 Corintianaich 1:1",
			"1 Corintianach 1:1",
			"1 Chorint 1:1",
			"1 Chor. 1:1",
			"1 Cor. 1:1",
			"1 Cor 1:1",
			"1. Corintianaich 1:1",
			"1. Corintianach 1:1",
			"1. Chorint 1:1",
			"1. Chor. 1:1",
			"1. Cor. 1:1",
			"1. Cor 1:1",
			"I Corintianaich 1:1",
			"I Corintianach 1:1",
			"I Chorint 1:1",
			"I Chor. 1:1",
			"I Cor. 1:1",
			"I Cor 1:1",
			"I. Corintianaich 1:1",
			"I. Corintianach 1:1",
			"I. Chorint 1:1",
			"I. Chor. 1:1",
			"I. Cor. 1:1",
			"I. Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gla)", () => {
		assert.equal(p.parse("2 Corintianaich 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corintianach 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Chorint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Chor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintianaich 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintianach 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Chorint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Chor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corintianaich 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corintianach 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Chorint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Chor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corintianaich 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corintianach 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Chorint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Chor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gla)", () => {
		const samples = [
			"2 Corintianaich 1:1",
			"2 Corintianach 1:1",
			"2 Chorint 1:1",
			"2 Chor. 1:1",
			"2 Cor. 1:1",
			"2 Cor 1:1",
			"2. Corintianaich 1:1",
			"2. Corintianach 1:1",
			"2. Chorint 1:1",
			"2. Chor. 1:1",
			"2. Cor. 1:1",
			"2. Cor 1:1",
			"II Corintianaich 1:1",
			"II Corintianach 1:1",
			"II Chorint 1:1",
			"II Chor. 1:1",
			"II Cor. 1:1",
			"II Cor 1:1",
			"II. Corintianaich 1:1",
			"II. Corintianach 1:1",
			"II. Chorint 1:1",
			"II. Chor. 1:1",
			"II. Cor. 1:1",
			"II. Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gla)", () => {
		assert.equal(p.parse("Colosianaich 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colosianach 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Cholosse 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gla)", () => {
		const samples = [
			"Colosianaich 1:1",
			"Colosianach 1:1",
			"Cholosse 1:1",
			"Col. 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gla)", () => {
		assert.equal(p.parse("Galàtianaich 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galàtianach 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ghalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gla)", () => {
		const samples = [
			"Galàtianaich 1:1",
			"Galàtianach 1:1",
			"Ghalatia 1:1",
			"Gal. 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gla)", () => {
		assert.equal(p.parse("Ephèsianaich 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ephèsianach 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ephesuis 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gla)", () => {
		const samples = [
			"Ephèsianaich 1:1",
			"Ephèsianach 1:1",
			"Ephesuis 1:1",
			"Eph. 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gla)", () => {
		assert.equal(p.parse("Philipianaich 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philipianach 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philippi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philip. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gla)", () => {
		const samples = [
			"Philipianaich 1:1",
			"Philipianach 1:1",
			"Philippi 1:1",
			"Philip. 1:1",
			"Philip 1:1",
			"Phil. 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gla)", () => {
		assert.equal(p.parse("1 Tesalònianaich 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalònianach 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessalonica 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesal. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalònianaich 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalònianach 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonica 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesal. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesalònianaich 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesalònianach 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thessalonica 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesal. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesalònianaich 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesalònianach 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thessalonica 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesal. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gla)", () => {
		const samples = [
			"1 Tesalònianaich 1:1",
			"1 Tesalònianach 1:1",
			"1 Thessalonica 1:1",
			"1 Tesal. 1:1",
			"1 Thess. 1:1",
			"1 Tes. 1:1",
			"1 Tes 1:1",
			"1. Tesalònianaich 1:1",
			"1. Tesalònianach 1:1",
			"1. Thessalonica 1:1",
			"1. Tesal. 1:1",
			"1. Thess. 1:1",
			"1. Tes. 1:1",
			"1. Tes 1:1",
			"I Tesalònianaich 1:1",
			"I Tesalònianach 1:1",
			"I Thessalonica 1:1",
			"I Tesal. 1:1",
			"I Thess. 1:1",
			"I Tes. 1:1",
			"I Tes 1:1",
			"I. Tesalònianaich 1:1",
			"I. Tesalònianach 1:1",
			"I. Thessalonica 1:1",
			"I. Tesal. 1:1",
			"I. Thess. 1:1",
			"I. Tes. 1:1",
			"I. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gla)", () => {
		assert.equal(p.parse("2 Tesalònianaich 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalònianach 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessalonica 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalònianaich 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalònianach 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonica 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalònianaich 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalònianach 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thessalonica 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalònianaich 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalònianach 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thessalonica 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gla)", () => {
		const samples = [
			"2 Tesalònianaich 1:1",
			"2 Tesalònianach 1:1",
			"2 Thessalonica 1:1",
			"2 Thess. 1:1",
			"2 Tes. 1:1",
			"2 Tes 1:1",
			"2. Tesalònianaich 1:1",
			"2. Tesalònianach 1:1",
			"2. Thessalonica 1:1",
			"2. Thess. 1:1",
			"2. Tes. 1:1",
			"2. Tes 1:1",
			"II Tesalònianaich 1:1",
			"II Tesalònianach 1:1",
			"II Thessalonica 1:1",
			"II Thess. 1:1",
			"II Tes. 1:1",
			"II Tes 1:1",
			"II. Tesalònianaich 1:1",
			"II. Tesalònianach 1:1",
			"II. Thessalonica 1:1",
			"II. Thess. 1:1",
			"II. Tes. 1:1",
			"II. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gla)", () => {
		assert.equal(p.parse("1 Timòteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Thimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Thim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timòteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Thimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Thim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timòteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Thimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Thim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timòteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Thimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Thim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gla)", () => {
		const samples = [
			"1 Timòteus 1:1",
			"1 Thimoti 1:1",
			"1 Thim. 1:1",
			"1 Tim. 1:1",
			"1 Tim 1:1",
			"1. Timòteus 1:1",
			"1. Thimoti 1:1",
			"1. Thim. 1:1",
			"1. Tim. 1:1",
			"1. Tim 1:1",
			"I Timòteus 1:1",
			"I Thimoti 1:1",
			"I Thim. 1:1",
			"I Tim. 1:1",
			"I Tim 1:1",
			"I. Timòteus 1:1",
			"I. Thimoti 1:1",
			"I. Thim. 1:1",
			"I. Tim. 1:1",
			"I. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gla)", () => {
		assert.equal(p.parse("2 Timòteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timòteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timòteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timòteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gla)", () => {
		const samples = [
			"2 Timòteus 1:1",
			"2 Timoti 1:1",
			"2 Tim. 1:1",
			"2 Tim 1:1",
			"2. Timòteus 1:1",
			"2. Timoti 1:1",
			"2. Tim. 1:1",
			"2. Tim 1:1",
			"II Timòteus 1:1",
			"II Timoti 1:1",
			"II Tim. 1:1",
			"II Tim 1:1",
			"II. Timòteus 1:1",
			"II. Timoti 1:1",
			"II. Tim. 1:1",
			"II. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gla)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tìtus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tìt. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tìt 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gla)", () => {
		const samples = [
			"Titus 1:1",
			"Tìtus 1:1",
			"Tìt. 1:1",
			"Tìt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gla)", () => {
		assert.equal(p.parse("Philemoin 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philèmon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philem. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gla)", () => {
		const samples = [
			"Philemoin 1:1",
			"Philemon 1:1",
			"Philèmon 1:1",
			"Philem. 1:1",
			"Philem 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gla)", () => {
		assert.equal(p.parse("Eabhraidhich 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("H-eabhraich 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eabhraich 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eabhr. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eabh. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eabh 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gla)", () => {
		const samples = [
			"Eabhraidhich 1:1",
			"H-eabhraich 1:1",
			"Eabhraich 1:1",
			"Eabhr. 1:1",
			"Eabh. 1:1",
			"Eabh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gla)", () => {
		assert.equal(p.parse("Sheumais 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Seumas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Seum. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Seum 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gla)", () => {
		const samples = [
			"Sheumais 1:1",
			"Seumas 1:1",
			"Seum. 1:1",
			"Seum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gla)", () => {
		assert.equal(p.parse("1 Pheadar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peadar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Phead. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pead. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pead 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pheadar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peadar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Phead. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pead. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pead 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pheadar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Peadar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Phead. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pead. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pead 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pheadar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Peadar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Phead. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pead. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pead 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gla)", () => {
		const samples = [
			"1 Pheadar 1:1",
			"1 Peadar 1:1",
			"1 Phead. 1:1",
			"1 Pead. 1:1",
			"1 Pead 1:1",
			"1. Pheadar 1:1",
			"1. Peadar 1:1",
			"1. Phead. 1:1",
			"1. Pead. 1:1",
			"1. Pead 1:1",
			"I Pheadar 1:1",
			"I Peadar 1:1",
			"I Phead. 1:1",
			"I Pead. 1:1",
			"I Pead 1:1",
			"I. Pheadar 1:1",
			"I. Peadar 1:1",
			"I. Phead. 1:1",
			"I. Pead. 1:1",
			"I. Pead 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gla)", () => {
		assert.equal(p.parse("2 Pheadar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peadar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Phead. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pead. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pead 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pheadar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peadar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Phead. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pead. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pead 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pheadar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Peadar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Phead. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pead. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pead 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pheadar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Peadar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Phead. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pead. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pead 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gla)", () => {
		const samples = [
			"2 Pheadar 1:1",
			"2 Peadar 1:1",
			"2 Phead. 1:1",
			"2 Pead. 1:1",
			"2 Pead 1:1",
			"2. Pheadar 1:1",
			"2. Peadar 1:1",
			"2. Phead. 1:1",
			"2. Pead. 1:1",
			"2. Pead 1:1",
			"II Pheadar 1:1",
			"II Peadar 1:1",
			"II Phead. 1:1",
			"II Pead. 1:1",
			"II Pead 1:1",
			"II. Pheadar 1:1",
			"II. Peadar 1:1",
			"II. Phead. 1:1",
			"II. Pead. 1:1",
			"II. Pead 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gla)", () => {
		assert.equal(p.parse("Iùdais 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Iùdas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Iùd. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Iuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Iùd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gla)", () => {
		const samples = [
			"Iùdais 1:1",
			"Iùdas 1:1",
			"Iùd. 1:1",
			"Iuda 1:1",
			"Iùd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (gla)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (gla)", () => {
		const samples = [
			"Tobit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (gla)", () => {
		assert.equal(p.parse("Iudit 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (gla)", () => {
		const samples = [
			"Iudit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (gla)", () => {
		assert.equal(p.parse("Baruc 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (gla)", () => {
		const samples = [
			"Baruc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (gla)", () => {
		assert.equal(p.parse("Susanna 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (gla)", () => {
		const samples = [
			"Susanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (gla)", () => {
		assert.equal(p.parse("1 Maccabeach 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabeach 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Maccabeach 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Maccabeach 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (gla)", () => {
		const samples = [
			"1 Maccabeach 1:1",
			"1. Maccabeach 1:1",
			"I Maccabeach 1:1",
			"I. Maccabeach 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (gla)", () => {
		assert.equal(p.parse("2 Maccabeach 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabeach 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Maccabeach 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Maccabeach 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (gla)", () => {
		const samples = [
			"2 Maccabeach 1:1",
			"2. Maccabeach 1:1",
			"II Maccabeach 1:1",
			"II. Maccabeach 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (gla)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (gla)", () => {
		const samples = [
			"Ester 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (gla)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (gla)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (gla)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (gla)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle verses (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (gla)", () => {
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (gla)", () => {
		assert.equal(p.parse("Phlm 2 & 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle book ranges (gla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gla)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Eoin - III Eoin").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Eoin – III Eoin").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Eoin — III Eoin").osis(), "1John.1-3John.1");
	});
});
