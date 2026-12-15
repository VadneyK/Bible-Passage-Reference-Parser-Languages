import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ibo.js";

describe("Localized book Gen (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ibo)", () => {
		assert.equal(p.parse("Jenesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ibo)", () => {
		const samples = [
			"Jenesis 1:1",
			"Jen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ibo)", () => {
		assert.equal(p.parse("Ọpupu 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ọpụpụ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ọpụ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ibo)", () => {
		const samples = [
			"Ọpupu 1:1",
			"Ọpụpụ 1:1",
			"Ọpụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ibo)", () => {
		assert.equal(p.parse("Levitikọs 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ibo)", () => {
		const samples = [
			"Levitikọs 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ibo)", () => {
		assert.equal(p.parse("Ọnu-ọgugu 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Ọnụọgụgụ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Ọnụ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ibo)", () => {
		const samples = [
			"Ọnu-ọgugu 1:1",
			"Ọnụọgụgụ 1:1",
			"Ọnụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ibo)", () => {
		assert.equal(p.parse("Abụ Akwa 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Abù-ákwá 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Akw 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ibo)", () => {
		const samples = [
			"Abụ Akwa 1:1",
			"Abù-ákwá 1:1",
			"Akw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ibo)", () => {
		assert.equal(p.parse("Mkpughe 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Nkpughe 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mkp 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ibo)", () => {
		const samples = [
			"Mkpughe 1:1",
			"Nkpughe 1:1",
			"Mkp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ibo)", () => {
		assert.equal(p.parse("Deuteronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Diuteronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dit 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ibo)", () => {
		const samples = [
			"Deuteronomi 1:1",
			"Diuteronomi 1:1",
			"Dit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ibo)", () => {
		assert.equal(p.parse("Joshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ibo)", () => {
		const samples = [
			"Joshua 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ibo)", () => {
		assert.equal(p.parse("Ndị Ikpe 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ndi-ikpe 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Nkp 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ibo)", () => {
		const samples = [
			"Ndị Ikpe 1:1",
			"Ndi-ikpe 1:1",
			"Nkp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ibo)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ibo)", () => {
		const samples = [
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ibo)", () => {
		assert.equal(p.parse("Aisaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Aịzaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Aịz 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ibo)", () => {
		const samples = [
			"Aisaia 1:1",
			"Aịzaya 1:1",
			"Aịz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ibo)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ibo)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1. Samuel 1:1",
			"I. Samuel 1:1",
			"1Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ibo)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ibo)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2. Samuel 1:1",
			"II. Samuel 1:1",
			"2Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ibo)", () => {
		assert.equal(p.parse("1 Ndị Eze 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Ndi-eze 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ndị Eze 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ndi-eze 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Ndị Eze 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Ndi-eze 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Ez 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ibo)", () => {
		const samples = [
			"1 Ndị Eze 1:1",
			"1 Ndi-eze 1:1",
			"1. Ndị Eze 1:1",
			"1. Ndi-eze 1:1",
			"I. Ndị Eze 1:1",
			"I. Ndi-eze 1:1",
			"1Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ibo)", () => {
		assert.equal(p.parse("2 Ndị Eze 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Ndi-eze 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ndị Eze 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ndi-eze 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Ndị Eze 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Ndi-eze 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Ez 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ibo)", () => {
		const samples = [
			"2 Ndị Eze 1:1",
			"2 Ndi-eze 1:1",
			"2. Ndị Eze 1:1",
			"2. Ndi-eze 1:1",
			"II. Ndị Eze 1:1",
			"II. Ndi-eze 1:1",
			"2Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ibo)", () => {
		assert.equal(p.parse("1 Ihe E Mere 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ihe Emere 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ihe E Mere 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ihe Emere 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Ihe E Mere 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Ihe Emere 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Ih 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ibo)", () => {
		const samples = [
			"1 Ihe E Mere 1:1",
			"1 Ihe Emere 1:1",
			"1. Ihe E Mere 1:1",
			"1. Ihe Emere 1:1",
			"I. Ihe E Mere 1:1",
			"I. Ihe Emere 1:1",
			"1Ih 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ibo)", () => {
		assert.equal(p.parse("2 Ihe E Mere 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ihe Emere 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ihe E Mere 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ihe Emere 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Ihe E Mere 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Ihe Emere 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Ih 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ibo)", () => {
		const samples = [
			"2 Ihe E Mere 1:1",
			"2 Ihe Emere 1:1",
			"2. Ihe E Mere 1:1",
			"2. Ihe Emere 1:1",
			"II. Ihe E Mere 1:1",
			"II. Ihe Emere 1:1",
			"2Ih 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ibo)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ibo)", () => {
		const samples = [
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ibo)", () => {
		assert.equal(p.parse("Nehemaia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemaya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ibo)", () => {
		const samples = [
			"Nehemaia 1:1",
			"Nehemaya 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ibo)", () => {
		assert.equal(p.parse("Esta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ibo)", () => {
		const samples = [
			"Esta 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ibo)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ibo)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ibo)", () => {
		assert.equal(p.parse("Ilu 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ibo)", () => {
		const samples = [
			"Ilu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ibo)", () => {
		assert.equal(p.parse("Ekiliziastis 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eklisiastis 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ekl 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ibo)", () => {
		const samples = [
			"Ekiliziastis 1:1",
			"Eklisiastis 1:1",
			"Ekl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ibo)", () => {
		assert.equal(p.parse("Abù Nke Abù 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Abụ nke Abụ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Abk 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ibo)", () => {
		const samples = [
			"Abù Nke Abù 1:1",
			"Abụ nke Abụ 1:1",
			"Abk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ibo)", () => {
		assert.equal(p.parse("Abù Ọma 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Abụ Ọma 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Abụ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ibo)", () => {
		const samples = [
			"Abù Ọma 1:1",
			"Abụ Ọma 1:1",
			"Abụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ibo)", () => {
		assert.equal(p.parse("Jeremaia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremaya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ibo)", () => {
		const samples = [
			"Jeremaia 1:1",
			"Jeremaya 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ibo)", () => {
		assert.equal(p.parse("Ezikiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Izikiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Izk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ibo)", () => {
		const samples = [
			"Ezikiel 1:1",
			"Izikiel 1:1",
			"Izk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ibo)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ibo)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ibo)", () => {
		assert.equal(p.parse("Hosiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ibo)", () => {
		const samples = [
			"Hosiya 1:1",
			"Hosea 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ibo)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Juel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jul 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ibo)", () => {
		const samples = [
			"Joel 1:1",
			"Juel 1:1",
			"Jul 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ibo)", () => {
		assert.equal(p.parse("Emos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Emọs 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ems 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ibo)", () => {
		const samples = [
			"Emos 1:1",
			"Emọs 1:1",
			"Ems 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ibo)", () => {
		assert.equal(p.parse("Obadaia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ọbadaya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ọbd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ibo)", () => {
		const samples = [
			"Obadaia 1:1",
			"Ọbadaya 1:1",
			"Ọbd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ibo)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ibo)", () => {
		const samples = [
			"Jona 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ibo)", () => {
		assert.equal(p.parse("Maika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mai 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ibo)", () => {
		const samples = [
			"Maika 1:1",
			"Mai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ibo)", () => {
		assert.equal(p.parse("Nehum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nhu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ibo)", () => {
		const samples = [
			"Nehum 1:1",
			"Nhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ibo)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ibo)", () => {
		const samples = [
			"Habakuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ibo)", () => {
		assert.equal(p.parse("Zefanaia 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefanaya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ibo)", () => {
		const samples = [
			"Zefanaia 1:1",
			"Zefanaya 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ibo)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hegai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Heg 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ibo)", () => {
		const samples = [
			"Hagai 1:1",
			"Hegai 1:1",
			"Heg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ibo)", () => {
		assert.equal(p.parse("Zekaraia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zekaraya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ibo)", () => {
		const samples = [
			"Zekaraia 1:1",
			"Zekaraya 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ibo)", () => {
		assert.equal(p.parse("Malakai 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakaị 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ibo)", () => {
		const samples = [
			"Malakai 1:1",
			"Malakaị 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ibo)", () => {
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ibo)", () => {
		const samples = [
			"Matiu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ibo)", () => {
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ibo)", () => {
		const samples = [
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ibo)", () => {
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ibo)", () => {
		const samples = [
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ibo)", () => {
		assert.equal(p.parse("1Jọn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jọn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jọn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jọn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ibo)", () => {
		const samples = [
			"1Jọn 1:1",
			"1 Jọn 1:1",
			"1. Jọn 1:1",
			"I. Jọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ibo)", () => {
		assert.equal(p.parse("2Jọn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jọn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jọn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jọn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ibo)", () => {
		const samples = [
			"2Jọn 1:1",
			"2 Jọn 1:1",
			"2. Jọn 1:1",
			"II. Jọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ibo)", () => {
		assert.equal(p.parse("III. Jọn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jọn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jọn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ibo)", () => {
		const samples = [
			"III. Jọn 1:1",
			"3 Jọn 1:1",
			"3Jọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ibo)", () => {
		assert.equal(p.parse("Jọn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ibo)", () => {
		const samples = [
			"Jọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ibo)", () => {
		assert.equal(p.parse("Ọlu Ndi-ozi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ọrụ Ndị Ozi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ọrụ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ibo)", () => {
		const samples = [
			"Ọlu Ndi-ozi 1:1",
			"Ọrụ Ndị Ozi 1:1",
			"Ọrụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ibo)", () => {
		assert.equal(p.parse("Ndi Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ndị Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ibo)", () => {
		const samples = [
			"Ndi Rom 1:1",
			"Ndị Rom 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ibo)", () => {
		assert.equal(p.parse("1 Ndi Kọrint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ndị Kọrint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ndi Kọrint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ndị Kọrint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Ndi Kọrint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Ndị Kọrint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kọ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ibo)", () => {
		const samples = [
			"1 Ndi Kọrint 1:1",
			"1 Ndị Kọrint 1:1",
			"1. Ndi Kọrint 1:1",
			"1. Ndị Kọrint 1:1",
			"I. Ndi Kọrint 1:1",
			"I. Ndị Kọrint 1:1",
			"1Kọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ibo)", () => {
		assert.equal(p.parse("2 Ndi Kọrint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ndị Kọrint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ndi Kọrint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ndị Kọrint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Ndi Kọrint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Ndị Kọrint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kọ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ibo)", () => {
		const samples = [
			"2 Ndi Kọrint 1:1",
			"2 Ndị Kọrint 1:1",
			"2. Ndi Kọrint 1:1",
			"2. Ndị Kọrint 1:1",
			"II. Ndi Kọrint 1:1",
			"II. Ndị Kọrint 1:1",
			"2Kọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ibo)", () => {
		assert.equal(p.parse("Ndi Kọlọsi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ndị Kọlọsị 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kọl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ibo)", () => {
		const samples = [
			"Ndi Kọlọsi 1:1",
			"Ndị Kọlọsị 1:1",
			"Kọl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ibo)", () => {
		assert.equal(p.parse("Ndị Galeshịa 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ndi Galetia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ibo)", () => {
		const samples = [
			"Ndị Galeshịa 1:1",
			"Ndi Galetia 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ibo)", () => {
		assert.equal(p.parse("Ndi Efesọs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ndị Efesọs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ibo)", () => {
		const samples = [
			"Ndi Efesọs 1:1",
			"Ndị Efesọs 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ibo)", () => {
		assert.equal(p.parse("Ndi Filipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Ndị Filipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ibo)", () => {
		const samples = [
			"Ndi Filipai 1:1",
			"Ndị Filipai 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ibo)", () => {
		assert.equal(p.parse("1 Ndi Tesalọnaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ndị Tesalonaịka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ndi Tesalọnaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ndị Tesalonaịka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Ndi Tesalọnaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Ndị Tesalonaịka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ibo)", () => {
		const samples = [
			"1 Ndi Tesalọnaika 1:1",
			"1 Ndị Tesalonaịka 1:1",
			"1. Ndi Tesalọnaika 1:1",
			"1. Ndị Tesalonaịka 1:1",
			"I. Ndi Tesalọnaika 1:1",
			"I. Ndị Tesalonaịka 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ibo)", () => {
		assert.equal(p.parse("2 Ndi Tesalọnaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ndị Tesalonaịka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ndi Tesalọnaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ndị Tesalonaịka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Ndi Tesalọnaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Ndị Tesalonaịka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ibo)", () => {
		const samples = [
			"2 Ndi Tesalọnaika 1:1",
			"2 Ndị Tesalonaịka 1:1",
			"2. Ndi Tesalọnaika 1:1",
			"2. Ndị Tesalonaịka 1:1",
			"II. Ndi Tesalọnaika 1:1",
			"II. Ndị Tesalonaịka 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ibo)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timọti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timọti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timọti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ibo)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 Timọti 1:1",
			"1. Timoti 1:1",
			"1. Timọti 1:1",
			"I. Timoti 1:1",
			"I. Timọti 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ibo)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timọti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timọti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timọti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ibo)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 Timọti 1:1",
			"2. Timoti 1:1",
			"2. Timọti 1:1",
			"II. Timoti 1:1",
			"II. Timọti 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ibo)", () => {
		assert.equal(p.parse("Taitọs 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Taịtọs 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Taị 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ibo)", () => {
		const samples = [
			"Taitọs 1:1",
			"Taịtọs 1:1",
			"Taị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ibo)", () => {
		assert.equal(p.parse("Failimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fịlịmọn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fịl 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ibo)", () => {
		const samples = [
			"Failimon 1:1",
			"Fịlịmọn 1:1",
			"Fịl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ibo)", () => {
		assert.equal(p.parse("Ndị Hibru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ndi-hibru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ibo)", () => {
		const samples = [
			"Ndị Hibru 1:1",
			"Ndi-hibru 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ibo)", () => {
		assert.equal(p.parse("Jemes 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jemis 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jem 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ibo)", () => {
		const samples = [
			"Jemes 1:1",
			"Jemis 1:1",
			"Jem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ibo)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ibo)", () => {
		const samples = [
			"1 Pita 1:1",
			"1. Pita 1:1",
			"I. Pita 1:1",
			"1Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ibo)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pt 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ibo)", () => {
		const samples = [
			"2 Pita 1:1",
			"2. Pita 1:1",
			"II. Pita 1:1",
			"2Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ibo)", () => {
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ibo)", () => {
		const samples = [
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle translations (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ibo)", () => {
		assert.deepEqual(p.parse("Lev 1 (ICB)").osis_and_translations(), [["Lev.1","ICB"]]);
		assert.deepEqual(p.parse("Lev 1 (IGBOB)").osis_and_translations(), [["Lev.1","IGBOB"]]);
	});
});
describe("Parser helper should handle book ranges (ibo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ibo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jọn - III. Jọn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jọn – III. Jọn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jọn — III. Jọn").osis(), "1John.1-3John.1");
	});
});
