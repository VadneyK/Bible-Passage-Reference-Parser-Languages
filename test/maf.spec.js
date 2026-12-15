import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/maf.js";

describe("Localized book Gen (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (maf)", () => {
		assert.equal(p.parse("Genèse 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (maf)", () => {
		const samples = [
			"Genèse 1:1",
			"Gen. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (maf)", () => {
		assert.equal(p.parse("Exode 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ex. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (maf)", () => {
		const samples = [
			"Exode 1:1",
			"Ex. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (maf)", () => {
		assert.equal(p.parse("Lèv. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (maf)", () => {
		const samples = [
			"Lèv. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (maf)", () => {
		assert.equal(p.parse("Nombres 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("No. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (maf)", () => {
		const samples = [
			"Nombres 1:1",
			"No. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (maf)", () => {
		assert.equal(p.parse("Lamentations de Jérémie 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (maf)", () => {
		const samples = [
			"Lamentations de Jérémie 1:1",
			"Lam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (maf)", () => {
		assert.equal(p.parse("Apocalypse 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Revelation 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (maf)", () => {
		const samples = [
			"Apocalypse 1:1",
			"Revelation 1:1",
			"Ap. 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (maf)", () => {
		assert.equal(p.parse("Deutéronome 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (maf)", () => {
		const samples = [
			"Deutéronome 1:1",
			"Deut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (maf)", () => {
		assert.equal(p.parse("Josué 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (maf)", () => {
		const samples = [
			"Josué 1:1",
			"Jos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (maf)", () => {
		assert.equal(p.parse("Juges 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ju. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (maf)", () => {
		const samples = [
			"Juges 1:1",
			"Ju. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (maf)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (maf)", () => {
		const samples = [
			"Ruth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (maf)", () => {
		assert.equal(p.parse("Esaie 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Es. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (maf)", () => {
		const samples = [
			"Esaie 1:1",
			"Es. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (maf)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (maf)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1 Sam. 1:1",
			"1. Samuel 1:1",
			"1. Sam. 1:1",
			"I Samuel 1:1",
			"I Sam. 1:1",
			"I. Samuel 1:1",
			"I. Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (maf)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (maf)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2 Sam. 1:1",
			"2. Samuel 1:1",
			"2. Sam. 1:1",
			"II Samuel 1:1",
			"II Sam. 1:1",
			"II. Samuel 1:1",
			"II. Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (maf)", () => {
		assert.equal(p.parse("1 Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 R. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. R. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I R. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. R. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (maf)", () => {
		const samples = [
			"1 Rois 1:1",
			"1 R. 1:1",
			"1. Rois 1:1",
			"1. R. 1:1",
			"I Rois 1:1",
			"I R. 1:1",
			"I. Rois 1:1",
			"I. R. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (maf)", () => {
		assert.equal(p.parse("2 Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 R. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. R. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II R. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. R. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (maf)", () => {
		const samples = [
			"2 Rois 1:1",
			"2 R. 1:1",
			"2. Rois 1:1",
			"2. R. 1:1",
			"II Rois 1:1",
			"II R. 1:1",
			"II. Rois 1:1",
			"II. R. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (maf)", () => {
		assert.equal(p.parse("1 Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Chron. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Chron. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Chron. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Chron. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (maf)", () => {
		const samples = [
			"1 Chroniques 1:1",
			"1 Chron. 1:1",
			"1. Chroniques 1:1",
			"1. Chron. 1:1",
			"I Chroniques 1:1",
			"I Chron. 1:1",
			"I. Chroniques 1:1",
			"I. Chron. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (maf)", () => {
		assert.equal(p.parse("2 Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Chron. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Chron. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Chron. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Chron. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (maf)", () => {
		const samples = [
			"2 Chroniques 1:1",
			"2 Chron. 1:1",
			"2. Chroniques 1:1",
			"2. Chron. 1:1",
			"II Chroniques 1:1",
			"II Chron. 1:1",
			"II. Chroniques 1:1",
			"II. Chron. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (maf)", () => {
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (maf)", () => {
		const samples = [
			"Esdras 1:1",
			"Esd. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (maf)", () => {
		assert.equal(p.parse("Néhémie 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Néh. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (maf)", () => {
		const samples = [
			"Néhémie 1:1",
			"Néh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (maf)", () => {
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (maf)", () => {
		const samples = [
			"Esther 1:1",
			"Est. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (maf)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (maf)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (maf)", () => {
		assert.equal(p.parse("Psaumes 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psaume 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (maf)", () => {
		const samples = [
			"Psaumes 1:1",
			"Ps. 1:1",
			"Psaume 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (maf)", () => {
		assert.equal(p.parse("Proverbes 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (maf)", () => {
		const samples = [
			"Proverbes 1:1",
			"Prov. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (maf)", () => {
		assert.equal(p.parse("Ecclésiaste 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (maf)", () => {
		const samples = [
			"Ecclésiaste 1:1",
			"Eccl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (maf)", () => {
		assert.equal(p.parse("Cantique des Cantiques 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cant. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (maf)", () => {
		const samples = [
			"Cantique des Cantiques 1:1",
			"Cant. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (maf)", () => {
		assert.equal(p.parse("Jérémie 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jér. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (maf)", () => {
		const samples = [
			"Jérémie 1:1",
			"Jér. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (maf)", () => {
		assert.equal(p.parse("Ezéchiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (maf)", () => {
		const samples = [
			"Ezéchiel 1:1",
			"Ez. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (maf)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (maf)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (maf)", () => {
		assert.equal(p.parse("Osée 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Os. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (maf)", () => {
		const samples = [
			"Osée 1:1",
			"Os. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (maf)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (maf)", () => {
		const samples = [
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (maf)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (maf)", () => {
		const samples = [
			"Amos 1:1",
			"Am. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (maf)", () => {
		assert.equal(p.parse("Abdias 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (maf)", () => {
		const samples = [
			"Abdias 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (maf)", () => {
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (maf)", () => {
		const samples = [
			"Jonas 1:1",
			"Jon. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (maf)", () => {
		assert.equal(p.parse("Michée 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mich. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (maf)", () => {
		const samples = [
			"Michée 1:1",
			"Mich. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (maf)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (maf)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (maf)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (maf)", () => {
		const samples = [
			"Habakuk 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (maf)", () => {
		assert.equal(p.parse("Sophonie 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Soph. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (maf)", () => {
		const samples = [
			"Sophonie 1:1",
			"Soph. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (maf)", () => {
		assert.equal(p.parse("Aggée 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ag. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (maf)", () => {
		const samples = [
			"Aggée 1:1",
			"Ag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (maf)", () => {
		assert.equal(p.parse("Zacharie 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zach. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (maf)", () => {
		const samples = [
			"Zacharie 1:1",
			"Zach. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (maf)", () => {
		assert.equal(p.parse("Malachie 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (maf)", () => {
		const samples = [
			"Malachie 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (maf)", () => {
		assert.equal(p.parse("Matthieu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matthew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (maf)", () => {
		const samples = [
			"Matthieu 1:1",
			"Matthew 1:1",
			"Mt. 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (maf)", () => {
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (maf)", () => {
		const samples = [
			"Marc 1:1",
			"Mark 1:1",
			"Mr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (maf)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (maf)", () => {
		const samples = [
			"Luke 1:1",
			"Luc 1:1",
			"Lc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (maf)", () => {
		assert.equal(p.parse("III Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jn. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (maf)", () => {
		const samples = [
			"III Jean 1:1",
			"III Jn. 1:1",
			"3 John 1:1",
			"3 Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (maf)", () => {
		assert.equal(p.parse("1 Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (maf)", () => {
		const samples = [
			"1 Jean 1:1",
			"1 John 1:1",
			"1 Jn. 1:1",
			"1 Jn 1:1",
			"1. Jean 1:1",
			"1. John 1:1",
			"1. Jn. 1:1",
			"1. Jn 1:1",
			"I Jean 1:1",
			"I John 1:1",
			"I Jn. 1:1",
			"I Jn 1:1",
			"I. Jean 1:1",
			"I. John 1:1",
			"I. Jn. 1:1",
			"I. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (maf)", () => {
		assert.equal(p.parse("2 Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (maf)", () => {
		const samples = [
			"2 Jean 1:1",
			"2 John 1:1",
			"2 Jn. 1:1",
			"2 Jn 1:1",
			"2. Jean 1:1",
			"2. John 1:1",
			"2. Jn. 1:1",
			"2. Jn 1:1",
			"II Jean 1:1",
			"II John 1:1",
			"II Jn. 1:1",
			"II Jn 1:1",
			"II. Jean 1:1",
			"II. John 1:1",
			"II. Jn. 1:1",
			"II. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (maf)", () => {
		assert.equal(p.parse("Jean 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jhn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (maf)", () => {
		const samples = [
			"Jean 1:1",
			"John 1:1",
			"Jhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (maf)", () => {
		assert.equal(p.parse("Actes 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Act 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (maf)", () => {
		const samples = [
			"Actes 1:1",
			"Acts 1:1",
			"Act 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (maf)", () => {
		assert.equal(p.parse("Romains 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romans 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (maf)", () => {
		const samples = [
			"Romains 1:1",
			"Romans 1:1",
			"Rom. 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (maf)", () => {
		assert.equal(p.parse("1 Corinthians 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthians 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corinthians 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corinthians 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Co 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (maf)", () => {
		const samples = [
			"1 Corinthians 1:1",
			"1 Corinthiens 1:1",
			"1 Cor. 1:1",
			"1 Co 1:1",
			"1. Corinthians 1:1",
			"1. Corinthiens 1:1",
			"1. Cor. 1:1",
			"1. Co 1:1",
			"I Corinthians 1:1",
			"I Corinthiens 1:1",
			"I Cor. 1:1",
			"I Co 1:1",
			"I. Corinthians 1:1",
			"I. Corinthiens 1:1",
			"I. Cor. 1:1",
			"I. Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (maf)", () => {
		assert.equal(p.parse("2 Corinthians 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthians 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corinthians 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corinthians 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Co 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (maf)", () => {
		const samples = [
			"2 Corinthians 1:1",
			"2 Corinthiens 1:1",
			"2 Cor. 1:1",
			"2 Co 1:1",
			"2. Corinthians 1:1",
			"2. Corinthiens 1:1",
			"2. Cor. 1:1",
			"2. Co 1:1",
			"II Corinthians 1:1",
			"II Corinthiens 1:1",
			"II Cor. 1:1",
			"II Co 1:1",
			"II. Corinthians 1:1",
			"II. Corinthiens 1:1",
			"II. Cor. 1:1",
			"II. Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (maf)", () => {
		assert.equal(p.parse("Colossians 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colossiens 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (maf)", () => {
		const samples = [
			"Colossians 1:1",
			"Colossiens 1:1",
			"Col. 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (maf)", () => {
		assert.equal(p.parse("Galatians 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galates 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (maf)", () => {
		const samples = [
			"Galatians 1:1",
			"Galates 1:1",
			"Gal. 1:1",
			"Ga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (maf)", () => {
		assert.equal(p.parse("Ephesians 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ephésiens 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (maf)", () => {
		const samples = [
			"Ephesians 1:1",
			"Ephésiens 1:1",
			"Eph. 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (maf)", () => {
		assert.equal(p.parse("Philippians 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philippiens 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phl 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (maf)", () => {
		const samples = [
			"Philippians 1:1",
			"Philippiens 1:1",
			"Phil. 1:1",
			"Phl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (maf)", () => {
		assert.equal(p.parse("1 Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessalonians 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonians 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thessalonians 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thessalonians 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Th 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (maf)", () => {
		const samples = [
			"1 Thessaloniciens 1:1",
			"1 Thessalonians 1:1",
			"1 Thess. 1:1",
			"1 Th 1:1",
			"1. Thessaloniciens 1:1",
			"1. Thessalonians 1:1",
			"1. Thess. 1:1",
			"1. Th 1:1",
			"I Thessaloniciens 1:1",
			"I Thessalonians 1:1",
			"I Thess. 1:1",
			"I Th 1:1",
			"I. Thessaloniciens 1:1",
			"I. Thessalonians 1:1",
			"I. Thess. 1:1",
			"I. Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (maf)", () => {
		assert.equal(p.parse("2 Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessalonians 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonians 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thessalonians 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thessalonians 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Th 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (maf)", () => {
		const samples = [
			"2 Thessaloniciens 1:1",
			"2 Thessalonians 1:1",
			"2 Thess. 1:1",
			"2 Th 1:1",
			"2. Thessaloniciens 1:1",
			"2. Thessalonians 1:1",
			"2. Thess. 1:1",
			"2. Th 1:1",
			"II Thessaloniciens 1:1",
			"II Thessalonians 1:1",
			"II Thess. 1:1",
			"II Th 1:1",
			"II. Thessaloniciens 1:1",
			"II. Thessalonians 1:1",
			"II. Thess. 1:1",
			"II. Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (maf)", () => {
		assert.equal(p.parse("1 Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (maf)", () => {
		const samples = [
			"1 Timothée 1:1",
			"1 Timothy 1:1",
			"1 Tim. 1:1",
			"1 Ti 1:1",
			"1. Timothée 1:1",
			"1. Timothy 1:1",
			"1. Tim. 1:1",
			"1. Ti 1:1",
			"I Timothée 1:1",
			"I Timothy 1:1",
			"I Tim. 1:1",
			"I Ti 1:1",
			"I. Timothée 1:1",
			"I. Timothy 1:1",
			"I. Tim. 1:1",
			"I. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (maf)", () => {
		assert.equal(p.parse("2 Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (maf)", () => {
		const samples = [
			"2 Timothée 1:1",
			"2 Timothy 1:1",
			"2 Tim. 1:1",
			"2 Ti 1:1",
			"2. Timothée 1:1",
			"2. Timothy 1:1",
			"2. Tim. 1:1",
			"2. Ti 1:1",
			"II Timothée 1:1",
			"II Timothy 1:1",
			"II Tim. 1:1",
			"II Ti 1:1",
			"II. Timothée 1:1",
			"II. Timothy 1:1",
			"II. Tim. 1:1",
			"II. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (maf)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (maf)", () => {
		const samples = [
			"Titus 1:1",
			"Tite 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (maf)", () => {
		assert.equal(p.parse("Philemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philémon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phi. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (maf)", () => {
		const samples = [
			"Philemon 1:1",
			"Philémon 1:1",
			"Phi. 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (maf)", () => {
		assert.equal(p.parse("Hébreux 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrews 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hébr. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("He 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (maf)", () => {
		const samples = [
			"Hébreux 1:1",
			"Hebrews 1:1",
			"Hébr. 1:1",
			"He 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (maf)", () => {
		assert.equal(p.parse("Jacques 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ja. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ja 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (maf)", () => {
		const samples = [
			"Jacques 1:1",
			"Ja. 1:1",
			"Ja 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (maf)", () => {
		assert.equal(p.parse("1 Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pi. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pi. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pi. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pi. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (maf)", () => {
		const samples = [
			"1 Pierre 1:1",
			"1 Peter 1:1",
			"1 Pi. 1:1",
			"1 Pe 1:1",
			"1. Pierre 1:1",
			"1. Peter 1:1",
			"1. Pi. 1:1",
			"1. Pe 1:1",
			"I Pierre 1:1",
			"I Peter 1:1",
			"I Pi. 1:1",
			"I Pe 1:1",
			"I. Pierre 1:1",
			"I. Peter 1:1",
			"I. Pi. 1:1",
			"I. Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (maf)", () => {
		assert.equal(p.parse("2 Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pi. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pi. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pi. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pi. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (maf)", () => {
		const samples = [
			"2 Pierre 1:1",
			"2 Peter 1:1",
			"2 Pi. 1:1",
			"2 Pe 1:1",
			"2. Pierre 1:1",
			"2. Peter 1:1",
			"2. Pi. 1:1",
			"2. Pe 1:1",
			"II Pierre 1:1",
			"II Peter 1:1",
			"II Pi. 1:1",
			"II Pe 1:1",
			"II. Pierre 1:1",
			"II. Peter 1:1",
			"II. Pi. 1:1",
			"II. Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (maf)", () => {
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (maf)", () => {
		const samples = [
			"Jude 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (maf)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (maf)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle 'ff' (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (maf)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle book ranges (maf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (maf)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean - III Jean").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean – III Jean").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean — III Jean").osis(), "1John.1-3John.1");
	});
});
