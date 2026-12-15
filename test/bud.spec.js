import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bud.js";

describe("Localized book Gen (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bud)", () => {
		assert.equal(p.parse("Genèse 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Diny 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bud)", () => {
		const samples = [
			"Genèse 1:1",
			"Diny 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bud)", () => {
		assert.equal(p.parse("Exode 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Disa 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bud)", () => {
		const samples = [
			"Exode 1:1",
			"Disa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (bud)", () => {
		assert.equal(p.parse("Bel et le Dragon 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Beel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (bud)", () => {
		const samples = [
			"Bel et le Dragon 1:1",
			"Beel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bud)", () => {
		assert.equal(p.parse("Lévitique 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Akoo 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bud)", () => {
		const samples = [
			"Lévitique 1:1",
			"Akoo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bud)", () => {
		assert.equal(p.parse("Nombres 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Dikà 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bud)", () => {
		const samples = [
			"Nombres 1:1",
			"Dikà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (bud)", () => {
		assert.equal(p.parse("Siracide 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Siira 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (bud)", () => {
		const samples = [
			"Siracide 1:1",
			"Siira 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (bud)", () => {
		assert.equal(p.parse("Sagesse 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Iciin 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (bud)", () => {
		const samples = [
			"Sagesse 1:1",
			"Iciin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bud)", () => {
		assert.equal(p.parse("Lamentations 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Iyal 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bud)", () => {
		const samples = [
			"Lamentations 1:1",
			"Iyal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (bud)", () => {
		assert.equal(p.parse("Lettre de Jérémie 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Yeer gbam 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (bud)", () => {
		const samples = [
			"Lettre de Jérémie 1:1",
			"Yeer gbam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bud)", () => {
		assert.equal(p.parse("Apocalypse 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Dilee 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bud)", () => {
		const samples = [
			"Apocalypse 1:1",
			"Dilee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bud)", () => {
		assert.equal(p.parse("Deutéronome 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ditee 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bud)", () => {
		const samples = [
			"Deutéronome 1:1",
			"Ditee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bud)", () => {
		assert.equal(p.parse("Josué 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bud)", () => {
		const samples = [
			"Josué 1:1",
			"Joos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bud)", () => {
		assert.equal(p.parse("Juges 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Bibɔ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bud)", () => {
		const samples = [
			"Juges 1:1",
			"Bibɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bud)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bud)", () => {
		const samples = [
			"Ruth 1:1",
			"Ruut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bud)", () => {
		assert.equal(p.parse("Esaïe 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yees 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bud)", () => {
		const samples = [
			"Esaïe 1:1",
			"Yees 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bud)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sami 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sami 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bud)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1 Sami 1:1",
			"1. Samuel 1:1",
			"1. Sami 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bud)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sami 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sami 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bud)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2 Sami 1:1",
			"2. Samuel 1:1",
			"2. Sami 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bud)", () => {
		assert.equal(p.parse("1 Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Bib 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Rois 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Bib 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bud)", () => {
		const samples = [
			"1 Rois 1:1",
			"1 Bib 1:1",
			"1. Rois 1:1",
			"1. Bib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bud)", () => {
		assert.equal(p.parse("2 Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Bib 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Rois 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Bib 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bud)", () => {
		const samples = [
			"2 Rois 1:1",
			"2 Bib 1:1",
			"2. Rois 1:1",
			"2. Bib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bud)", () => {
		assert.equal(p.parse("1 Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kroo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Chroniques 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kroo 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bud)", () => {
		const samples = [
			"1 Chroniques 1:1",
			"1 Kroo 1:1",
			"1. Chroniques 1:1",
			"1. Kroo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bud)", () => {
		assert.equal(p.parse("2 Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kroo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Chroniques 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kroo 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bud)", () => {
		const samples = [
			"2 Chroniques 1:1",
			"2 Kroo 1:1",
			"2. Chroniques 1:1",
			"2. Kroo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bud)", () => {
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Eesi 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bud)", () => {
		const samples = [
			"Esdras 1:1",
			"Eesi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bud)", () => {
		assert.equal(p.parse("Néhémie 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neey 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bud)", () => {
		const samples = [
			"Néhémie 1:1",
			"Neey 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bud)", () => {
		assert.equal(p.parse("Yoob 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bud)", () => {
		const samples = [
			"Yoob 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bud)", () => {
		assert.equal(p.parse("Psaumes 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ilan 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psaume 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bud)", () => {
		const samples = [
			"Psaumes 1:1",
			"Ilan 1:1",
			"Psaume 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bud)", () => {
		assert.equal(p.parse("Proverbes 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Alaŋ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bud)", () => {
		const samples = [
			"Proverbes 1:1",
			"Alaŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bud)", () => {
		assert.equal(p.parse("Ecclésiaste 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Uciŋ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bud)", () => {
		const samples = [
			"Ecclésiaste 1:1",
			"Uciŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (bud)", () => {
		assert.equal(p.parse("Cantique des trois jeunes 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("B3L 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (bud)", () => {
		const samples = [
			"Cantique des trois jeunes 1:1",
			"B3L 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bud)", () => {
		assert.equal(p.parse("Cantique des Cantiques 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Slaŋ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bud)", () => {
		const samples = [
			"Cantique des Cantiques 1:1",
			"Slaŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bud)", () => {
		assert.equal(p.parse("Jérémie 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yeer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bud)", () => {
		const samples = [
			"Jérémie 1:1",
			"Yeer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bud)", () => {
		assert.equal(p.parse("Ezéchiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eesee 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bud)", () => {
		const samples = [
			"Ezéchiel 1:1",
			"Eesee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bud)", () => {
		assert.equal(p.parse("Daniel (hébreu) 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dani 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bud)", () => {
		const samples = [
			"Daniel (hébreu) 1:1",
			"Dani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bud)", () => {
		assert.equal(p.parse("Osee 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Osée 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bud)", () => {
		const samples = [
			"Osee 1:1",
			"Osée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bud)", () => {
		assert.equal(p.parse("Joël 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joow 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bud)", () => {
		const samples = [
			"Joël 1:1",
			"Joow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bud)", () => {
		assert.equal(p.parse("Amoos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bud)", () => {
		const samples = [
			"Amoos 1:1",
			"Amos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bud)", () => {
		assert.equal(p.parse("Abdias 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ooba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bud)", () => {
		const samples = [
			"Abdias 1:1",
			"Ooba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bud)", () => {
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yoona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bud)", () => {
		const samples = [
			"Jonas 1:1",
			"Yoona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bud)", () => {
		assert.equal(p.parse("Michée 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miik 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bud)", () => {
		const samples = [
			"Michée 1:1",
			"Miik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bud)", () => {
		assert.equal(p.parse("Nahoum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nawum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bud)", () => {
		const samples = [
			"Nahoum 1:1",
			"Nawum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bud)", () => {
		assert.equal(p.parse("Habaquq 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abak 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bud)", () => {
		const samples = [
			"Habaquq 1:1",
			"Abak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bud)", () => {
		assert.equal(p.parse("Sophonie 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Seef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bud)", () => {
		const samples = [
			"Sophonie 1:1",
			"Seef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bud)", () => {
		assert.equal(p.parse("Aggée 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Agaa 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bud)", () => {
		const samples = [
			"Aggée 1:1",
			"Agaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bud)", () => {
		assert.equal(p.parse("Zacharie 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Saka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bud)", () => {
		const samples = [
			"Zacharie 1:1",
			"Saka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bud)", () => {
		assert.equal(p.parse("Malachie 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bud)", () => {
		const samples = [
			"Malachie 1:1",
			"Mala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bud)", () => {
		assert.equal(p.parse("Matthieu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bud)", () => {
		const samples = [
			"Matthieu 1:1",
			"Maat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bud)", () => {
		assert.equal(p.parse("Maar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bud)", () => {
		const samples = [
			"Maar 1:1",
			"Marc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bud)", () => {
		assert.equal(p.parse("Luuki 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bud)", () => {
		const samples = [
			"Luuki 1:1",
			"Luc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bud)", () => {
		assert.equal(p.parse("1 Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoow 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoow 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bud)", () => {
		const samples = [
			"1 Jean 1:1",
			"1 Yoow 1:1",
			"1. Jean 1:1",
			"1. Yoow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bud)", () => {
		assert.equal(p.parse("2 Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoow 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoow 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bud)", () => {
		const samples = [
			"2 Jean 1:1",
			"2 Yoow 1:1",
			"2. Jean 1:1",
			"2. Yoow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bud)", () => {
		assert.equal(p.parse("3 Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoow 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoow 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bud)", () => {
		const samples = [
			"3 Jean 1:1",
			"3 Yoow 1:1",
			"3. Jean 1:1",
			"3. Yoow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bud)", () => {
		assert.equal(p.parse("Jean 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoow 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bud)", () => {
		const samples = [
			"Jean 1:1",
			"Yoow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bud)", () => {
		assert.equal(p.parse("Actes 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Atuun 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bud)", () => {
		const samples = [
			"Actes 1:1",
			"Atuun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bud)", () => {
		assert.equal(p.parse("Romains 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Room 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bud)", () => {
		const samples = [
			"Romains 1:1",
			"Room 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bud)", () => {
		assert.equal(p.parse("1 Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kɔra 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔra 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bud)", () => {
		const samples = [
			"1 Corinthiens 1:1",
			"1 Kɔra 1:1",
			"1. Corinthiens 1:1",
			"1. Kɔra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bud)", () => {
		assert.equal(p.parse("2 Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kɔra 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔra 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bud)", () => {
		const samples = [
			"2 Corinthiens 1:1",
			"2 Kɔra 1:1",
			"2. Corinthiens 1:1",
			"2. Kɔra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bud)", () => {
		assert.equal(p.parse("Colossiens 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kool 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bud)", () => {
		const samples = [
			"Colossiens 1:1",
			"Kool 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bud)", () => {
		assert.equal(p.parse("Galates 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gala 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bud)", () => {
		const samples = [
			"Galates 1:1",
			"Gala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bud)", () => {
		assert.equal(p.parse("Ephésiens 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bud)", () => {
		const samples = [
			"Ephésiens 1:1",
			"Eef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bud)", () => {
		assert.equal(p.parse("Philippiens 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fiil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bud)", () => {
		const samples = [
			"Philippiens 1:1",
			"Fiil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bud)", () => {
		assert.equal(p.parse("1 Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tees 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tees 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bud)", () => {
		const samples = [
			"1 Thessaloniciens 1:1",
			"1 Tees 1:1",
			"1. Thessaloniciens 1:1",
			"1. Tees 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bud)", () => {
		assert.equal(p.parse("2 Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tees 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tees 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bud)", () => {
		const samples = [
			"2 Thessaloniciens 1:1",
			"2 Tees 1:1",
			"2. Thessaloniciens 1:1",
			"2. Tees 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bud)", () => {
		assert.equal(p.parse("1 Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tiim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tiim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bud)", () => {
		const samples = [
			"1 Timothée 1:1",
			"1 Tiim 1:1",
			"1. Timothée 1:1",
			"1. Tiim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bud)", () => {
		assert.equal(p.parse("2 Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tiim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tiim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bud)", () => {
		const samples = [
			"2 Timothée 1:1",
			"2 Tiim 1:1",
			"2. Timothée 1:1",
			"2. Tiim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bud)", () => {
		assert.equal(p.parse("Tiiti 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bud)", () => {
		const samples = [
			"Tiiti 1:1",
			"Tite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bud)", () => {
		assert.equal(p.parse("Philémon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fiilm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bud)", () => {
		const samples = [
			"Philémon 1:1",
			"Fiilm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bud)", () => {
		assert.equal(p.parse("Hébreux 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eebru 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bud)", () => {
		const samples = [
			"Hébreux 1:1",
			"Eebru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bud)", () => {
		assert.equal(p.parse("Jacques 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaku 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bud)", () => {
		const samples = [
			"Jacques 1:1",
			"Yaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bud)", () => {
		assert.equal(p.parse("1 Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bud)", () => {
		const samples = [
			"1 Pierre 1:1",
			"1 Peet 1:1",
			"1. Pierre 1:1",
			"1. Peet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bud)", () => {
		assert.equal(p.parse("2 Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bud)", () => {
		const samples = [
			"2 Pierre 1:1",
			"2 Peet 1:1",
			"2. Pierre 1:1",
			"2. Peet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bud)", () => {
		assert.equal(p.parse("Juudi 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bud)", () => {
		const samples = [
			"Juudi 1:1",
			"Jude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (bud)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Toob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (bud)", () => {
		const samples = [
			"Tobit 1:1",
			"Toob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (bud)", () => {
		assert.equal(p.parse("Judith 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Judii 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (bud)", () => {
		const samples = [
			"Judith 1:1",
			"Judii 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (bud)", () => {
		assert.equal(p.parse("Baruch 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baru 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (bud)", () => {
		const samples = [
			"Baruch 1:1",
			"Baru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (bud)", () => {
		assert.equal(p.parse("Susanne 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Suus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (bud)", () => {
		const samples = [
			"Susanne 1:1",
			"Suus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (bud)", () => {
		assert.equal(p.parse("1 Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Maka 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabées 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maka 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (bud)", () => {
		const samples = [
			"1 Maccabées 1:1",
			"1 Maka 1:1",
			"1. Maccabées 1:1",
			"1. Maka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (bud)", () => {
		assert.equal(p.parse("2 Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Maka 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabées 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maka 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (bud)", () => {
		const samples = [
			"2 Maccabées 1:1",
			"2 Maka 1:1",
			"2. Maccabées 1:1",
			"2. Maka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (bud)", () => {
		assert.equal(p.parse("Esther (grec) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Eest greek 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (bud)", () => {
		const samples = [
			"Esther (grec) 1:1",
			"Eest greek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bud)", () => {
		assert.equal(p.parse("Esther (hébreu) 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Eest 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bud)", () => {
		const samples = [
			"Esther (hébreu) 1:1",
			"Esther 1:1",
			"Eest 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (bud)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (bud)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bud)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bud)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean - 3 Jean").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean – 3 Jean").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean — 3 Jean").osis(), "1John.1-3John.1");
	});
});
